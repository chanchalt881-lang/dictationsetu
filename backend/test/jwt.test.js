import { test } from "node:test";
import assert from "node:assert/strict";
import { signJwt, verifyJwt } from "../src/jwt.js";

const SECRET = "test-secret-do-not-use-in-production";
const NOW = Date.UTC(2026, 11, 25, 12, 0, 0);

test("JWT sign/verify roundtrip", async () => {
  const token = await signJwt({ sub: "user-1", email: "a@example.com" }, SECRET, 3600, NOW);
  const payload = await verifyJwt(token, SECRET, NOW + 1000);
  assert.equal(payload.sub, "user-1");
  assert.equal(payload.email, "a@example.com");
});

test("JWT galat secret se verify nahi hota", async () => {
  const token = await signJwt({ sub: "user-1" }, SECRET, 3600, NOW);
  assert.equal(await verifyJwt(token, "dusra-secret", NOW), null);
});

test("JWT tampered payload reject hota hai", async () => {
  const token = await signJwt({ sub: "user-1" }, SECRET, 3600, NOW);
  const parts = token.split(".");
  // payload badal kar dusra user banne ki koshish
  const fakePayload = Buffer.from(JSON.stringify({
    sub: "admin", iat: Math.floor(NOW / 1000), exp: Math.floor(NOW / 1000) + 3600
  })).toString("base64url");
  const tampered = parts[0] + "." + fakePayload + "." + parts[2];
  assert.equal(await verifyJwt(tampered, SECRET, NOW), null);
});

test("JWT expired reject hota hai", async () => {
  const token = await signJwt({ sub: "user-1" }, SECRET, 60, NOW);
  assert.equal(await verifyJwt(token, SECRET, NOW + 61 * 1000), null);
  // expiry se pehle valid hai
  const ok = await verifyJwt(token, SECRET, NOW + 59 * 1000);
  assert.equal(ok.sub, "user-1");
});

test("JWT alg=none attack reject hota hai", async () => {
  const header = Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({
    sub: "admin", exp: Math.floor(NOW / 1000) + 3600
  })).toString("base64url");
  assert.equal(await verifyJwt(header + "." + payload + ".", SECRET, NOW), null);
});

test("JWT khaali/kachra token reject hota hai", async () => {
  assert.equal(await verifyJwt("", SECRET, NOW), null);
  assert.equal(await verifyJwt("abc.def", SECRET, NOW), null);
  assert.equal(await verifyJwt(null, SECRET, NOW), null);
});
