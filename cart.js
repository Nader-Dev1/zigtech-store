// Pure cart logic — shared by the browser UI and node --test.
(function (root) {
  const FREE_SHIPPING_THRESHOLD = 1000; // SAR, after discount
  const SHIPPING_FEE = 49; // SAR
  const VAT_RATE = 0.15;
  const COUPONS = { ZIG10: 0.10 };

  const round2 = (n) => Math.round(n * 100) / 100;

  function addItem(cart, id, qty = 1) {
    if (!id || qty < 1) return cart.slice();
    const next = cart.map((i) => ({ ...i }));
    const found = next.find((i) => i.id === id);
    if (found) found.qty += qty;
    else next.push({ id, qty });
    return next;
  }

  function removeItem(cart, id) {
    return cart.filter((i) => i.id !== id);
  }

  function setQty(cart, id, qty) {
    if (qty < 1) return removeItem(cart, id);
    return cart.map((i) => (i.id === id ? { ...i, qty } : { ...i }));
  }

  function totals(cart, products, couponCode) {
    const byId = new Map(products.map((p) => [p.id, p]));
    let subtotal = 0;
    let count = 0;
    for (const item of cart) {
      const p = byId.get(item.id);
      if (!p) continue;
      subtotal += p.price * item.qty;
      count += item.qty;
    }
    subtotal = round2(subtotal);
    const code = (couponCode || "").trim().toUpperCase();
    const discountRate = COUPONS[code] || 0;
    const discount = round2(subtotal * discountRate);
    const afterDiscount = round2(subtotal - discount);
    const shipping = count === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const vat = round2((afterDiscount + shipping) * VAT_RATE);
    const total = round2(afterDiscount + shipping + vat);
    return {
      count, subtotal, discount, discountRate,
      couponValid: discountRate > 0,
      shipping, freeShipping: count > 0 && shipping === 0,
      vat, total,
    };
  }

  const api = { addItem, removeItem, setQty, totals, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, VAT_RATE, COUPONS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ZIG_CART = api;
})(typeof window !== "undefined" ? window : globalThis);
