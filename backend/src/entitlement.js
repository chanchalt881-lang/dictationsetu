/* ============================================================
   Entitlement logic — free limit aur premium.
   Ye pure functions hain (koi DB/network nahi), isliye
   unit test asaan hai. Router DB se count laakar inhe deta hai.

   Rules (PLAN.md ke hisab se):
   - Free: roz 2 dictation practice
   - Premium: unlimited (₹99/mahina, ₹499/saal)
   - "Roz" ka matlab India ka din (IST, UTC+5:30)
   ============================================================ */

export const FREE_DICTATIONS_PER_DAY = 2;

export const PLANS = {
  monthly: { amountPaise: 9900, days: 30, label: "Premium Monthly" },
  yearly: { amountPaise: 49900, days: 365, label: "Premium Yearly" }
};

const IST_OFFSET_MS = 5.5 * 3600 * 1000;

/** Diye gaye samay ke IST din ki shuruaat (UTC ms me). */
export function istDayStartMs(nowMs) {
  const ist = new Date(nowMs + IST_OFFSET_MS);
  const startIstAsUtc = Date.UTC(
    ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()
  );
  return startIstAsUtc - IST_OFFSET_MS;
}

/** Subscription abhi active hai ya nahi. */
export function isPremiumActive(subscription, nowMs = Date.now()) {
  if (!subscription) return false;
  if (subscription.status && subscription.status !== "active") return false;
  return typeof subscription.expires_at === "number" &&
    subscription.expires_at > nowMs;
}

/**
 * Entitlement jawab banao.
 * @param {{premium:boolean, usedToday:number}} input
 * usedToday = aaj (IST) ke dictation attempts ki ginti.
 */
export function entitlement({ premium, usedToday }) {
  const used = Math.max(0, Math.floor(usedToday || 0));
  if (premium) {
    return {
      premium: true,
      freeLimitPerDay: FREE_DICTATIONS_PER_DAY,
      usedToday: used,
      remainingToday: null, // unlimited
      canPractice: true
    };
  }
  const remaining = Math.max(0, FREE_DICTATIONS_PER_DAY - used);
  return {
    premium: false,
    freeLimitPerDay: FREE_DICTATIONS_PER_DAY,
    usedToday: used,
    remainingToday: remaining,
    canPractice: remaining > 0
  };
}

/**
 * Payment ke baad nayi expiry nikalo.
 * Agar subscription abhi bacha hai to usi ke aage judta hai
 * (student ka bacha hua samay barbaad nahi hota), warna aaj se.
 */
export function computeNewExpiry(nowMs, currentExpiryMs, plan) {
  const p = PLANS[plan];
  if (!p) throw new Error("Unknown plan: " + plan);
  const base = (typeof currentExpiryMs === "number" && currentExpiryMs > nowMs)
    ? currentExpiryMs
    : nowMs;
  return base + p.days * 24 * 3600 * 1000;
}
