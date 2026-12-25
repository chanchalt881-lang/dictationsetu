/* ============================================================
   JWT (HS256) — session token sign/verify.
   Web Crypto use hota hai, isliye Cloudflare Worker aur
   Node 18+ dono me chalta hai. Koi external dependency nahi.
   Secret hamesha env se aayega (JWT_SECRET), code me kabhi nahi.
   ============================================================ */

function base64UrlEncode(bytes) {
  let bin = "";
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecodeToBytes(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (str.length % 4)) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function base64UrlDecodeToString(str) {
  return new TextDecoder().decode(base64UrlDecodeToBytes(str));
}

async function hmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

/**
 * Session JWT banao.
 * @param {object} payload  e.g. { sub: userId, email }
 * @param {string} secret   env.JWT_SECRET
 * @param {number} ttlSec   kitne second valid rahe (default 30 din)
 * @param {number} [nowMs]  test ke liye override
 */
export async function signJwt(payload, secret, ttlSec = 30 * 24 * 3600, nowMs = Date.now()) {
  if (!secret) throw new Error("JWT secret missing");
  const header = { alg: "HS256", typ: "JWT" };
  const iat = Math.floor(nowMs / 1000);
  const body = { ...payload, iat, exp: iat + ttlSec };
  const enc = (obj) => base64UrlEncode(new TextEncoder().encode(JSON.stringify(obj)));
  const signingInput = enc(header) + "." + enc(body);
  const key = await hmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signingInput));
  return signingInput + "." + base64UrlEncode(sig);
}

/**
 * JWT verify karo. Sahi ho to payload, warna null.
 * Signature, alg aur expiry — teeno check hote hain.
 */
export async function verifyJwt(token, secret, nowMs = Date.now()) {
  try {
    if (!token || !secret || typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const header = JSON.parse(base64UrlDecodeToString(parts[0]));
    if (header.alg !== "HS256") return null; // alg confusion se bacho
    const key = await hmacKey(secret);
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlDecodeToBytes(parts[2]),
      new TextEncoder().encode(parts[0] + "." + parts[1])
    );
    if (!ok) return null;
    const payload = JSON.parse(base64UrlDecodeToString(parts[1]));
    if (!payload.exp || payload.exp * 1000 <= nowMs) return null; // expired
    return payload;
  } catch (e) {
    return null;
  }
}

export { base64UrlEncode, base64UrlDecodeToBytes, base64UrlDecodeToString };
