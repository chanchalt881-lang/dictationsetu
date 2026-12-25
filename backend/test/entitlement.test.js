import { test } from "node:test";
import assert from "node:assert/strict";
import {
  entitlement,
  isPremiumActive,
  computeNewExpiry,
  istDayStartMs,
  FREE_DICTATIONS_PER_DAY,
  PLANS
} from "../src/entitlement.js";

const DAY = 24 * 3600 * 1000;
const NOW = Date.UTC(2026, 11, 25, 12, 0, 0); // 25 Dec 2026, 17:30 IST

test("Free user: 0 used -> 2 bache, practice allowed", () => {
  const e = entitlement({ premium: false, usedToday: 0 });
  assert.equal(e.remainingToday, 2);
  assert.equal(e.canPractice, true);
  assert.equal(e.freeLimitPerDay, FREE_DICTATIONS_PER_DAY);
});

test("Free user: 1 used -> 1 bacha", () => {
  const e = entitlement({ premium: false, usedToday: 1 });
  assert.equal(e.remainingToday, 1);
  assert.equal(e.canPractice, true);
});

test("Free user: 2 used -> limit khatm, practice band", () => {
  const e = entitlement({ premium: false, usedToday: 2 });
  assert.equal(e.remainingToday, 0);
  assert.equal(e.canPractice, false);
});

test("Free user: limit se zyada used -> remaining negative nahi hota", () => {
  const e = entitlement({ premium: false, usedToday: 5 });
  assert.equal(e.remainingToday, 0);
  assert.equal(e.canPractice, false);
});

test("Premium user: unlimited, chahe kitna bhi used ho", () => {
  const e = entitlement({ premium: true, usedToday: 50 });
  assert.equal(e.remainingToday, null);
  assert.equal(e.canPractice, true);
});

test("isPremiumActive: future expiry = active, past = nahi", () => {
  assert.equal(isPremiumActive({ status: "active", expires_at: NOW + DAY }, NOW), true);
  assert.equal(isPremiumActive({ status: "active", expires_at: NOW - 1 }, NOW), false);
  assert.equal(isPremiumActive(null, NOW), false);
  assert.equal(isPremiumActive({ status: "cancelled", expires_at: NOW + DAY }, NOW), false);
});

test("computeNewExpiry: naya subscription aaj se judta hai", () => {
  assert.equal(computeNewExpiry(NOW, null, "monthly"), NOW + 30 * DAY);
  assert.equal(computeNewExpiry(NOW, null, "yearly"), NOW + 365 * DAY);
});

test("computeNewExpiry: bacha hua samay barbaad nahi hota (extend hota hai)", () => {
  const currentExpiry = NOW + 10 * DAY; // 10 din bache hain
  assert.equal(computeNewExpiry(NOW, currentExpiry, "monthly"), currentExpiry + 30 * DAY);
});

test("computeNewExpiry: expired subscription aaj se shuru hota hai", () => {
  const oldExpiry = NOW - 5 * DAY;
  assert.equal(computeNewExpiry(NOW, oldExpiry, "yearly"), NOW + 365 * DAY);
});

test("computeNewExpiry: galat plan par error", () => {
  assert.throws(() => computeNewExpiry(NOW, null, "weekly"));
});

test("Plan prices sahi hain (₹99 / ₹499 paise me)", () => {
  assert.equal(PLANS.monthly.amountPaise, 9900);
  assert.equal(PLANS.yearly.amountPaise, 49900);
});

test("istDayStartMs: IST din ki shuruaat sahi niklti hai", () => {
  // 25 Dec 2026 17:30 IST (= 12:00 UTC) -> din ki shuruaat 25 Dec 00:00 IST = 24 Dec 18:30 UTC
  assert.equal(istDayStartMs(NOW), Date.UTC(2026, 11, 24, 18, 30, 0));
  // Raat 1 baje IST (26 Dec 01:00 IST = 25 Dec 19:30 UTC) -> shuruaat 26 Dec 00:00 IST
  const lateNight = Date.UTC(2026, 11, 25, 19, 30, 0);
  assert.equal(istDayStartMs(lateNight), Date.UTC(2026, 11, 25, 18, 30, 0));
  // Din ki shuruaat hamesha now se pehle ya barabar, aur 24 ghante ke andar
  const start = istDayStartMs(NOW);
  assert.ok(start <= NOW && NOW - start < DAY);
});
