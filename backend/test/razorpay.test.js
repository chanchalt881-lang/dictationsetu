import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import {
  verifyCheckoutSignature,
  verifyWebhookSignature,
  timingSafeEqual
} from "../src/razorpay.js";

/* Test vectors node:crypto se independently banaye gaye hain —
   bilkul waise jaise Razorpay server banata hai. */

const KEY_SECRET = "test_key_secret_123";
const WEBHOOK_SECRET = "test_webhook_secret_456";

test("Checkout signature sahi ho to verify hota hai", async () => {
  const orderId = "order_ABC123";
  const paymentId = "pay_XYZ789";
  const signature = createHmac("sha256", KEY_SECRET)
    .update(orderId + "|" + paymentId)
    .digest("hex");
  const ok = await verifyCheckoutSignature(
    { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature },
    KEY_SECRET
  );
  assert.equal(ok, true);
});

test("Checkout signature galat payment id par fail hota hai", async () => {
  const signature = createHmac("sha256", KEY_SECRET)
    .update("order_ABC123|pay_XYZ789")
    .digest("hex");
  const ok = await verifyCheckoutSignature(
    { razorpay_order_id: "order_ABC123", razorpay_payment_id: "pay_DUSRA", razorpay_signature: signature },
    KEY_SECRET
  );
  assert.equal(ok, false);
});

test("Checkout signature galat secret par fail hota hai", async () => {
  const signature = createHmac("sha256", "hamlaawar-ka-secret")
    .update("order_ABC123|pay_XYZ789")
    .digest("hex");
  const ok = await verifyCheckoutSignature(
    { razorpay_order_id: "order_ABC123", razorpay_payment_id: "pay_XYZ789", razorpay_signature: signature },
    KEY_SECRET
  );
  assert.equal(ok, false);
});

test("Checkout signature missing fields par fail hota hai", async () => {
  assert.equal(await verifyCheckoutSignature({}, KEY_SECRET), false);
  assert.equal(await verifyCheckoutSignature(
    { razorpay_order_id: "o", razorpay_payment_id: "p" }, KEY_SECRET), false);
});

test("Webhook signature sahi body par verify hota hai", async () => {
  const body = JSON.stringify({
    event: "payment.captured",
    payload: { payment: { entity: { id: "pay_1", order_id: "order_1" } } }
  });
  const signature = createHmac("sha256", WEBHOOK_SECRET).update(body).digest("hex");
  assert.equal(await verifyWebhookSignature(body, signature, WEBHOOK_SECRET), true);
});

test("Webhook signature badli hui body par fail hota hai", async () => {
  const body = JSON.stringify({ event: "payment.captured", amount: 9900 });
  const signature = createHmac("sha256", WEBHOOK_SECRET).update(body).digest("hex");
  const tampered = JSON.stringify({ event: "payment.captured", amount: 100 });
  assert.equal(await verifyWebhookSignature(tampered, signature, WEBHOOK_SECRET), false);
});

test("timingSafeEqual basic cases", () => {
  assert.equal(timingSafeEqual("abc", "abc"), true);
  assert.equal(timingSafeEqual("abc", "abd"), false);
  assert.equal(timingSafeEqual("abc", "abcd"), false);
  assert.equal(timingSafeEqual(null, "abc"), false);
});
