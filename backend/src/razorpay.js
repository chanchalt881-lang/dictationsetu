/* ============================================================
   Razorpay integration.
   - Order banana: Razorpay Orders API (key id/secret env se)
   - Checkout signature verify: HMAC_SHA256(order_id + "|" + payment_id, key_secret)
   - Webhook signature verify: HMAC_SHA256(raw_body, webhook_secret)
   Docs: https://razorpay.com/docs/payments/server-integration/nodejs/payment-verification/
   Koi asli key code me nahi — sab env vars se.
   ============================================================ */

import { PLANS } from "./entitlement.js";

async function hmacSha256Hex(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Timing-safe string compare (signature check ke liye). */
export function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Checkout success signature verify karo.
 * Razorpay checkout handler se milta hai:
 *   razorpay_order_id, razorpay_payment_id, razorpay_signature
 */
export async function verifyCheckoutSignature(
  { razorpay_order_id, razorpay_payment_id, razorpay_signature },
  keySecret
) {
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !keySecret) {
    return false;
  }
  const expected = await hmacSha256Hex(
    keySecret,
    razorpay_order_id + "|" + razorpay_payment_id
  );
  return timingSafeEqual(expected, String(razorpay_signature).toLowerCase());
}

/**
 * Webhook signature verify karo.
 * rawBody = request ki asli body string (JSON parse se pehle wali),
 * signature = "x-razorpay-signature" header.
 */
export async function verifyWebhookSignature(rawBody, signature, webhookSecret) {
  if (!rawBody || !signature || !webhookSecret) return false;
  const expected = await hmacSha256Hex(webhookSecret, rawBody);
  return timingSafeEqual(expected, String(signature).toLowerCase());
}

/**
 * Razorpay order banao. Amount hamesha server-side PLANS se aata hai —
 * client jo bheje uspar bharosa nahi karte.
 * @returns Razorpay order object { id, amount, currency, ... }
 */
export async function createRazorpayOrder({ plan, userId, keyId, keySecret, fetchFn = fetch }) {
  const p = PLANS[plan];
  if (!p) throw new Error("Unknown plan: " + plan);
  if (!keyId || !keySecret) throw new Error("Razorpay keys env me set nahi hain");
  const auth = btoa(keyId + ":" + keySecret);
  const res = await fetchFn("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Authorization": "Basic " + auth,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount: p.amountPaise,
      currency: "INR",
      receipt: "ds_" + userId.slice(0, 8) + "_" + Date.now(),
      notes: { user_id: userId, plan }
    })
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error("Razorpay order failed (" + res.status + "): " + text.slice(0, 200));
  }
  return res.json();
}

export { hmacSha256Hex };
