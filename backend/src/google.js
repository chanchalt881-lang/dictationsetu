/* ============================================================
   Google ID token verification.
   Frontend Google Identity Services se ID token bhejta hai;
   yahan uski RS256 signature Google ke JWKS se verify hoti hai,
   saath me iss / aud / exp check. Client par kabhi bharosa nahi.
   Docs: https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
   ============================================================ */

import { base64UrlDecodeToBytes, base64UrlDecodeToString } from "./jwt.js";

const JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const VALID_ISSUERS = ["accounts.google.com", "https://accounts.google.com"];

let jwksCache = { keys: null, fetchedAt: 0 };
const JWKS_TTL_MS = 60 * 60 * 1000; // 1 ghanta cache

async function getJwks(fetchFn) {
  const now = Date.now();
  if (jwksCache.keys && now - jwksCache.fetchedAt < JWKS_TTL_MS) {
    return jwksCache.keys;
  }
  const res = await fetchFn(JWKS_URL);
  if (!res.ok) throw new Error("Google JWKS fetch failed: " + res.status);
  const data = await res.json();
  jwksCache = { keys: data.keys || [], fetchedAt: now };
  return jwksCache.keys;
}

/**
 * Google ID token verify karo.
 * @param {string} idToken
 * @param {string} clientId  env.GOOGLE_CLIENT_ID
 * @returns {Promise<null|{sub,email,name,picture,emailVerified}>}
 */
export async function verifyGoogleIdToken(idToken, clientId, fetchFn = fetch) {
  try {
    if (!idToken || !clientId || typeof idToken !== "string") return null;
    const parts = idToken.split(".");
    if (parts.length !== 3) return null;

    const header = JSON.parse(base64UrlDecodeToString(parts[0]));
    if (header.alg !== "RS256" || !header.kid) return null;

    const keys = await getJwks(fetchFn);
    const jwk = keys.find((k) => k.kid === header.kid);
    if (!jwk) return null;

    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const ok = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      base64UrlDecodeToBytes(parts[2]),
      new TextEncoder().encode(parts[0] + "." + parts[1])
    );
    if (!ok) return null;

    const payload = JSON.parse(base64UrlDecodeToString(parts[1]));
    if (!VALID_ISSUERS.includes(payload.iss)) return null;
    if (payload.aud !== clientId) return null;
    if (!payload.exp || payload.exp * 1000 <= Date.now()) return null;
    if (!payload.sub || !payload.email) return null;

    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name || "",
      picture: payload.picture || "",
      emailVerified: payload.email_verified === true ||
        payload.email_verified === "true"
    };
  } catch (e) {
    return null;
  }
}
