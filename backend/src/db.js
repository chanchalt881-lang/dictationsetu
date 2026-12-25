/* ============================================================
   D1 database queries. env.DB binding wrangler.toml me hai.
   Saari queries prepared statements ke saath (SQL injection safe).
   Schema: backend/schema.sql
   ============================================================ */

export async function upsertUser(db, { sub, email, name, picture }, nowMs) {
  const existing = await db
    .prepare("SELECT * FROM users WHERE google_sub = ?")
    .bind(sub)
    .first();
  if (existing) {
    await db
      .prepare("UPDATE users SET email = ?, name = ?, picture = ?, updated_at = ? WHERE id = ?")
      .bind(email, name || "", picture || "", nowMs, existing.id)
      .run();
    return { ...existing, email, name: name || "", picture: picture || "" };
  }
  const id = crypto.randomUUID();
  await db
    .prepare(
      "INSERT INTO users (id, google_sub, email, name, picture, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
    .bind(id, sub, email, name || "", picture || "", nowMs, nowMs)
    .run();
  return { id, google_sub: sub, email, name: name || "", picture: picture || "" };
}

export async function getUserById(db, userId) {
  return db.prepare("SELECT * FROM users WHERE id = ?").bind(userId).first();
}

export async function insertAttempt(db, userId, a, nowMs) {
  const res = await db
    .prepare(
      `INSERT INTO attempts (
        user_id, type, dictation_id, title, language, voice, speed_wpm,
        accuracy, typing_wpm, omissions, additions, spelling, correct,
        original_words, duration_min, gross_wpm, net_wpm,
        correct_chars, incorrect_chars, typed_chars, client_ts, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      userId, a.type, a.dictationId, a.title, a.language, a.voice, a.speedWpm,
      a.accuracy, a.typingWpm, a.omissions, a.additions, a.spelling, a.correct,
      a.originalWords, a.durationMin, a.grossWpm, a.netWpm,
      a.correctChars, a.incorrectChars, a.typedChars, a.clientTs, nowMs
    )
    .run();
  return res.meta ? res.meta.last_row_id : null;
}

export async function listAttempts(db, userId, limit) {
  const { results } = await db
    .prepare(
      "SELECT * FROM attempts WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT ?"
    )
    .bind(userId, limit)
    .all();
  return results || [];
}

/** Aaj (IST din ki shuruaat se) kitne dictation attempts hue — free limit ke liye. */
export async function countDictationAttemptsSince(db, userId, sinceMs) {
  const row = await db
    .prepare(
      "SELECT COUNT(*) AS n FROM attempts WHERE user_id = ? AND type = 'dictation' AND created_at >= ?"
    )
    .bind(userId, sinceMs)
    .first();
  return row ? row.n : 0;
}

export async function getSubscription(db, userId) {
  return db
    .prepare("SELECT * FROM subscriptions WHERE user_id = ?")
    .bind(userId)
    .first();
}

/** Subscription activate/extend karo (ek user ki ek hi row, upsert). */
export async function upsertSubscription(db, userId, plan, expiresAtMs, nowMs) {
  await db
    .prepare(
      `INSERT INTO subscriptions (user_id, plan, status, started_at, expires_at, created_at, updated_at)
       VALUES (?, ?, 'active', ?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET
         plan = excluded.plan, status = 'active',
         expires_at = excluded.expires_at, updated_at = excluded.updated_at`
    )
    .bind(userId, plan, nowMs, expiresAtMs, nowMs, nowMs)
    .run();
}

export async function insertPayment(db, { userId, plan, amountPaise, razorpayOrderId }, nowMs) {
  await db
    .prepare(
      `INSERT INTO payments (user_id, plan, amount_paise, currency, razorpay_order_id, status, created_at, updated_at)
       VALUES (?, ?, ?, 'INR', ?, 'created', ?, ?)`
    )
    .bind(userId, plan, amountPaise, razorpayOrderId, nowMs, nowMs)
    .run();
}

export async function getPaymentByOrderId(db, razorpayOrderId) {
  return db
    .prepare("SELECT * FROM payments WHERE razorpay_order_id = ?")
    .bind(razorpayOrderId)
    .first();
}

/**
 * Payment ko paid mark karo. Idempotent hai: agar pehle se paid hai to
 * dobara kuch nahi hota (webhook + verify dono aa sakte hain).
 * @returns {boolean} true agar is call ne paid kiya (pehli baar)
 */
export async function markPaymentPaid(db, razorpayOrderId, razorpayPaymentId, nowMs) {
  const res = await db
    .prepare(
      `UPDATE payments SET status = 'paid', razorpay_payment_id = ?, updated_at = ?
       WHERE razorpay_order_id = ? AND status != 'paid'`
    )
    .bind(razorpayPaymentId, nowMs, razorpayOrderId)
    .run();
  return !!(res.meta && res.meta.changes > 0);
}
