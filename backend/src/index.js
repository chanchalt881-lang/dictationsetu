/* ============================================================
   DictationSetu API — Cloudflare Worker.
   Endpoints:
     GET  /api/health
     POST /api/auth/google                 Google ID token -> session JWT
     GET  /api/me                          login user + subscription
     POST /api/attempts                    result save (login zaroori)
     GET  /api/attempts?limit=100          history (login zaroori)
     GET  /api/subscription                premium status
     GET  /api/entitlement                 free-limit / premium haal
     POST /api/payments/razorpay/order     order banao (₹99 / ₹499)
     POST /api/payments/razorpay/verify    checkout signature verify
     POST /api/payments/razorpay/webhook   Razorpay webhook (signature se surakshit)

   Env vars (wrangler secret / vars — README dekho):
     DB (D1 binding), JWT_SECRET, GOOGLE_CLIENT_ID,
     RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET,
     SITE_ORIGIN (e.g. https://dictationsetu.com)
   ============================================================ */

import { signJwt, verifyJwt } from "./jwt.js";
import { verifyGoogleIdToken } from "./google.js";
import {
  createRazorpayOrder,
  verifyCheckoutSignature,
  verifyWebhookSignature
} from "./razorpay.js";
import {
  PLANS,
  entitlement,
  isPremiumActive,
  computeNewExpiry,
  istDayStartMs
} from "./entitlement.js";
import * as db from "./db.js";

/* ---------- helpers ---------- */

function corsHeaders(env, request) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.SITE_ORIGIN || "";
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
  // Sirf apni site ke origin ko allow karo (placeholder env se badlega)
  if (allowed && origin === allowed) {
    headers["Access-Control-Allow-Origin"] = allowed;
  }
  return headers;
}

function json(env, request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(env, request) }
  });
}

function error(env, request, status, message) {
  return json(env, request, { error: message }, status);
}

async function readJson(request) {
  try {
    return await request.json();
  } catch (e) {
    return null;
  }
}

async function requireUser(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return null;
  const payload = await verifyJwt(token, env.JWT_SECRET);
  if (!payload || !payload.sub) return null;
  return payload; // { sub: userId, email, iat, exp }
}

function publicUser(u) {
  return { id: u.id, email: u.email, name: u.name, picture: u.picture };
}

function subscriptionView(sub, nowMs) {
  const premium = isPremiumActive(sub, nowMs);
  return {
    premium,
    plan: sub ? sub.plan : null,
    expiresAt: sub ? sub.expires_at : null
  };
}

/* Attempt input validation — client ke bheje number par andha bharosa nahi */
function cleanAttempt(body) {
  if (!body || typeof body !== "object") return null;
  const type = body.type === "typing" ? "typing" : "dictation";
  const str = (v, max) =>
    typeof v === "string" ? v.slice(0, max) : null;
  const num = (v, min, max) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return null;
    return Math.min(max, Math.max(min, n));
  };
  const int = (v, min, max) => {
    const n = num(v, min, max);
    return n === null ? null : Math.round(n);
  };
  return {
    type,
    dictationId: str(body.dictationId || body.passageId, 100),
    title: str(body.title, 200),
    language: str(body.language, 20),
    voice: str(body.voice, 20),
    speedWpm: num(body.speedWpm, 0, 300),
    accuracy: num(body.accuracy, 0, 100),
    typingWpm: num(body.typingWpm, 0, 300),
    omissions: int(body.omissions, 0, 10000),
    additions: int(body.additions, 0, 10000),
    spelling: int(body.spelling, 0, 10000),
    correct: int(body.correct, 0, 10000),
    originalWords: int(body.originalWords, 0, 10000),
    durationMin: num(body.durationMin, 0, 120),
    grossWpm: num(body.grossWpm, 0, 300),
    netWpm: num(body.netWpm, 0, 300),
    correctChars: int(body.correctChars, 0, 100000),
    incorrectChars: int(body.incorrectChars, 0, 100000),
    typedChars: int(body.typedChars, 0, 100000),
    clientTs: int(body.ts, 0, 4102444800000) // saal 2100 tak
  };
}

/* Payment pakka hone par subscription activate/extend (idempotent) */
async function activateFromPayment(env, payment, razorpayPaymentId, nowMs) {
  const firstTime = await db.markPaymentPaid(
    env.DB, payment.razorpay_order_id, razorpayPaymentId, nowMs
  );
  if (!firstTime) return; // pehle se paid — dobara extend mat karo
  const sub = await db.getSubscription(env.DB, payment.user_id);
  const newExpiry = computeNewExpiry(
    nowMs, sub ? sub.expires_at : null, payment.plan
  );
  await db.upsertSubscription(env.DB, payment.user_id, payment.plan, newExpiry, nowMs);
}

/* ---------- route handlers ---------- */

async function handleGoogleAuth(request, env) {
  const body = await readJson(request);
  if (!body || !body.idToken) return error(env, request, 400, "idToken chahiye");
  const profile = await verifyGoogleIdToken(body.idToken, env.GOOGLE_CLIENT_ID);
  if (!profile) return error(env, request, 401, "Google token verify nahi hua");
  if (!profile.emailVerified) return error(env, request, 401, "Email verified nahi hai");
  const now = Date.now();
  const user = await db.upsertUser(env.DB, profile, now);
  const token = await signJwt({ sub: user.id, email: user.email }, env.JWT_SECRET);
  const sub = await db.getSubscription(env.DB, user.id);
  return json(env, request, {
    token,
    user: publicUser(user),
    subscription: subscriptionView(sub, now)
  });
}

async function handleMe(request, env, auth) {
  const user = await db.getUserById(env.DB, auth.sub);
  if (!user) return error(env, request, 404, "User nahi mila");
  const sub = await db.getSubscription(env.DB, user.id);
  return json(env, request, {
    user: publicUser(user),
    subscription: subscriptionView(sub, Date.now())
  });
}

async function handleCreateAttempt(request, env, auth) {
  const body = await readJson(request);
  const attempt = cleanAttempt(body);
  if (!attempt) return error(env, request, 400, "Attempt data sahi nahi hai");
  const id = await db.insertAttempt(env.DB, auth.sub, attempt, Date.now());
  return json(env, request, { ok: true, id }, 201);
}

async function handleListAttempts(request, env, auth) {
  const url = new URL(request.url);
  let limit = parseInt(url.searchParams.get("limit") || "100", 10);
  if (!Number.isFinite(limit)) limit = 100;
  limit = Math.min(500, Math.max(1, limit));
  const rows = await db.listAttempts(env.DB, auth.sub, limit);
  return json(env, request, { attempts: rows });
}

async function handleSubscription(request, env, auth) {
  const sub = await db.getSubscription(env.DB, auth.sub);
  return json(env, request, subscriptionView(sub, Date.now()));
}

async function handleEntitlement(request, env, auth) {
  const now = Date.now();
  const sub = await db.getSubscription(env.DB, auth.sub);
  const premium = isPremiumActive(sub, now);
  const usedToday = await db.countDictationAttemptsSince(
    env.DB, auth.sub, istDayStartMs(now)
  );
  return json(env, request, {
    ...entitlement({ premium, usedToday }),
    plan: sub ? sub.plan : null,
    expiresAt: sub ? sub.expires_at : null
  });
}

async function handleCreateOrder(request, env, auth) {
  const body = await readJson(request);
  const plan = body && body.plan;
  if (!PLANS[plan]) return error(env, request, 400, "Plan 'monthly' ya 'yearly' hona chahiye");
  let order;
  try {
    order = await createRazorpayOrder({
      plan,
      userId: auth.sub,
      keyId: env.RAZORPAY_KEY_ID,
      keySecret: env.RAZORPAY_KEY_SECRET
    });
  } catch (e) {
    return error(env, request, 502, "Order nahi ban paya, thodi der me dobara try karo");
  }
  await db.insertPayment(env.DB, {
    userId: auth.sub,
    plan,
    amountPaise: PLANS[plan].amountPaise,
    razorpayOrderId: order.id
  }, Date.now());
  return json(env, request, {
    orderId: order.id,
    amount: PLANS[plan].amountPaise,
    currency: "INR",
    plan,
    keyId: env.RAZORPAY_KEY_ID // public key id hai, checkout ke liye chahiye
  });
}

async function handleVerifyPayment(request, env, auth) {
  const body = await readJson(request);
  if (!body) return error(env, request, 400, "Payment data chahiye");
  const ok = await verifyCheckoutSignature(body, env.RAZORPAY_KEY_SECRET);
  if (!ok) return error(env, request, 400, "Payment signature verify nahi hua");
  const payment = await db.getPaymentByOrderId(env.DB, body.razorpay_order_id);
  if (!payment) return error(env, request, 404, "Order nahi mila");
  if (payment.user_id !== auth.sub) return error(env, request, 403, "Ye order tumhara nahi hai");
  const now = Date.now();
  await activateFromPayment(env, payment, body.razorpay_payment_id, now);
  const sub = await db.getSubscription(env.DB, auth.sub);
  return json(env, request, { ok: true, subscription: subscriptionView(sub, now) });
}

async function handleWebhook(request, env) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") || "";
  const ok = await verifyWebhookSignature(rawBody, signature, env.RAZORPAY_WEBHOOK_SECRET);
  if (!ok) return error(env, request, 400, "Webhook signature galat hai");
  let event;
  try {
    event = JSON.parse(rawBody);
  } catch (e) {
    return error(env, request, 400, "Webhook body JSON nahi hai");
  }
  // payment.captured / order.paid par subscription activate karo.
  // Baaki events ko 200 dekar ignore karo (Razorpay retry na kare).
  const entity =
    (event.payload && event.payload.payment && event.payload.payment.entity) || null;
  if ((event.event === "payment.captured" || event.event === "order.paid") && entity) {
    const payment = await db.getPaymentByOrderId(env.DB, entity.order_id);
    if (payment) {
      await activateFromPayment(env, payment, entity.id, Date.now());
    }
  }
  return json(env, request, { ok: true });
}

/* ---------- router ---------- */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const method = request.method;

    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env, request) });
    }

    try {
      if (path === "/api/health" && method === "GET") {
        return json(env, request, { ok: true, service: "dictationsetu-api" });
      }
      if (path === "/api/auth/google" && method === "POST") {
        return handleGoogleAuth(request, env);
      }
      if (path === "/api/payments/razorpay/webhook" && method === "POST") {
        return handleWebhook(request, env);
      }

      // Iske neeche sab login-required hai
      const protectedRoutes = [
        "/api/me", "/api/attempts", "/api/subscription", "/api/entitlement",
        "/api/payments/razorpay/order", "/api/payments/razorpay/verify"
      ];
      if (protectedRoutes.includes(path)) {
        const auth = await requireUser(request, env);
        if (!auth) return error(env, request, 401, "Login zaroori hai");
        if (path === "/api/me" && method === "GET") return handleMe(request, env, auth);
        if (path === "/api/attempts" && method === "POST") return handleCreateAttempt(request, env, auth);
        if (path === "/api/attempts" && method === "GET") return handleListAttempts(request, env, auth);
        if (path === "/api/subscription" && method === "GET") return handleSubscription(request, env, auth);
        if (path === "/api/entitlement" && method === "GET") return handleEntitlement(request, env, auth);
        if (path === "/api/payments/razorpay/order" && method === "POST") return handleCreateOrder(request, env, auth);
        if (path === "/api/payments/razorpay/verify" && method === "POST") return handleVerifyPayment(request, env, auth);
        return error(env, request, 405, "Method allowed nahi hai");
      }

      return error(env, request, 404, "Route nahi mila");
    } catch (e) {
      return error(env, request, 500, "Server error, thodi der me try karo");
    }
  }
};
