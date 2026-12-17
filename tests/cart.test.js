const test = require("node:test");
const assert = require("node:assert/strict");
const { addItem, removeItem, setQty, totals } = require("../cart.js");
const { PRODUCTS } = require("../products.js");

const P = [
  { id: "a", price: 500 },
  { id: "b", price: 100 },
];

test("addItem merges quantities for the same product", () => {
  let cart = addItem([], "a", 1);
  cart = addItem(cart, "a", 2);
  cart = addItem(cart, "b", 1);
  assert.deepEqual(cart, [{ id: "a", qty: 3 }, { id: "b", qty: 1 }]);
});

test("setQty updates and removes at zero; removeItem deletes", () => {
  let cart = [{ id: "a", qty: 2 }, { id: "b", qty: 1 }];
  cart = setQty(cart, "a", 5);
  assert.equal(cart[0].qty, 5);
  cart = setQty(cart, "a", 0);
  assert.deepEqual(cart, [{ id: "b", qty: 1 }]);
  assert.deepEqual(removeItem(cart, "b"), []);
});

test("free shipping at/above 1000 SAR after discount, fee below", () => {
  assert.equal(totals([{ id: "a", qty: 2 }], P).shipping, 0); // 1000
  assert.equal(totals([{ id: "b", qty: 1 }], P).shipping, 49); // 100
  assert.equal(totals([], P).shipping, 0);
  assert.equal(totals([], P).total, 0);
});

test("ZIG10 coupon gives 10% and can drop below free-shipping threshold", () => {
  const t = totals([{ id: "a", qty: 2 }], P, "zig10"); // 1000 -> 900
  assert.equal(t.couponValid, true);
  assert.equal(t.discount, 100);
  assert.equal(t.shipping, 49);
});

test("invalid coupon gives no discount", () => {
  const t = totals([{ id: "a", qty: 1 }], P, "NOPE");
  assert.equal(t.couponValid, false);
  assert.equal(t.discount, 0);
});

test("VAT 15% applies to discounted subtotal + shipping", () => {
  const t = totals([{ id: "b", qty: 1 }], P); // 100 + 49 = 149, VAT 22.35
  assert.equal(t.vat, 22.35);
  assert.equal(t.total, 171.35);
  const t2 = totals([{ id: "a", qty: 4 }], P, "ZIG10"); // 2000-200=1800, ship 0, VAT 270
  assert.equal(t2.vat, 270);
  assert.equal(t2.total, 2070);
});

test("unknown product ids are ignored", () => {
  const t = totals([{ id: "ghost", qty: 3 }], P);
  assert.equal(t.count, 0);
  assert.equal(t.total, 0);
});

test("catalog has at least 12 products with required fields", () => {
  assert.ok(PRODUCTS.length >= 12);
  for (const p of PRODUCTS) {
    assert.ok(p.id && p.name && p.category && p.desc && Array.isArray(p.specs));
    assert.ok(p.price > 0 && p.stock >= 0 && p.rating > 0);
  }
});
