(function () {
  const PRODUCTS = window.ZIG_PRODUCTS;
  const CATEGORIES = window.ZIG_CATEGORIES;
  const C = window.ZIG_CART;
  const WHATSAPP = "966568063384";
  const $ = (s) => document.querySelector(s);
  const fmt = (n) => n.toLocaleString("ar-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ر.س";

  const ICONS = {
    "شبكات": '<circle cx="32" cy="14" r="6"/><circle cx="14" cy="50" r="6"/><circle cx="50" cy="50" r="6"/><path d="M32 20v10M32 30L17 44M32 30l15 14"/>',
    "كاميرات": '<rect x="8" y="24" width="34" height="18" rx="4"/><path d="M42 29l14-7v22l-14-7"/><circle cx="25" cy="33" r="5"/>',
    "حضور وانصراف": '<rect x="18" y="8" width="28" height="48" rx="5"/><circle cx="32" cy="26" r="8"/><path d="M25 46h14M28 52h8"/>',
    "اتصالات": '<path d="M14 12h10l4 14-7 5a34 34 0 0 0 12 12l5-7 14 4v10a4 4 0 0 1-4 4A46 46 0 0 1 10 16a4 4 0 0 1 4-4z"/>',
    "بنية تحتية": '<rect x="14" y="8" width="36" height="48" rx="4"/><path d="M14 24h36M14 40h36"/><circle cx="21" cy="16" r="1.6"/><circle cx="21" cy="32" r="1.6"/><circle cx="21" cy="48" r="1.6"/>',
    "طاقة وعرض": '<rect x="8" y="14" width="48" height="32" rx="4"/><path d="M34 20l-8 12h7l-4 10 11-14h-7l4-8z"/>',
  };
  const icon = (cat) => `<svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[cat] || ICONS["شبكات"]}</svg>`;

  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("zigtech-store-cart") || "[]"); } catch (e) { cart = []; }
  let coupon = localStorage.getItem("zigtech-store-coupon") || "";
  let activeCat = "الكل";

  const save = () => {
    localStorage.setItem("zigtech-store-cart", JSON.stringify(cart));
    localStorage.setItem("zigtech-store-coupon", coupon);
  };
  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  function renderCats() {
    $("#cats").innerHTML = CATEGORIES.map((c) =>
      `<button data-cat="${c}" class="${c === activeCat ? "active" : ""}">${c}</button>`).join("");
    document.querySelectorAll("[data-cat]").forEach((b) =>
      b.addEventListener("click", () => { activeCat = b.dataset.cat; renderCats(); renderGrid(); }));
  }

  function visible() {
    const q = $("#search").value.trim().toLowerCase();
    let list = PRODUCTS.filter((p) =>
      (activeCat === "الكل" || p.category === activeCat) &&
      (!q || (p.name + " " + p.desc + " " + p.category).toLowerCase().includes(q)));
    const sort = $("#sort").value;
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderGrid() {
    const list = visible();
    $("#resultInfo").textContent = `عرض ${list.length} من ${PRODUCTS.length} منتج`;
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map((p) => `
      <article class="card">
        <div class="thumb">${icon(p.category)}</div>
        <div class="card-body">
          <span class="cat">${p.category}</span>
          <h3>${p.name}</h3><p>${p.desc}</p>
          <div class="meta"><span>★ ${p.rating}</span>
          <span class="${p.stock ? "in" : "out"}">${p.stock ? "متوفر" : "نفدت الكمية"}</span></div>
          <div class="price">${fmt(p.price)} <small>شامل؟ لا — الضريبة عند الإتمام</small></div>
          <div class="card-actions">
            <button class="cta" data-add="${p.id}" ${p.stock ? "" : "disabled"}>أضف للسلة</button>
            <button class="ghost" data-details="${p.id}">التفاصيل</button>
          </div>
        </div>
      </article>`).join("");
    document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
      cart = C.addItem(cart, b.dataset.add, 1); save(); renderCart(); openDrawer();
    }));
    document.querySelectorAll("[data-details]").forEach((b) =>
      b.addEventListener("click", () => showDetails(b.dataset.details)));
  }

  function showDetails(id) {
    const p = byId(id);
    $("#modalBody").innerHTML = `
      <div class="thumb" style="border-radius:14px">${icon(p.category)}</div>
      <span class="cat">${p.category}</span><h2>${p.name}</h2><p>${p.desc}</p>
      <ul class="specs">${p.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
      <div class="meta"><span>★ ${p.rating}</span><span class="${p.stock ? "in" : "out"}">${p.stock ? `متوفر (${p.stock})` : "نفدت الكمية"}</span></div>
      <div class="price">${fmt(p.price)}</div>
      <button class="cta full" id="modalAdd" ${p.stock ? "" : "disabled"}>أضف للسلة</button>`;
    openModal();
    const btn = $("#modalAdd");
    if (btn) btn.addEventListener("click", () => { cart = C.addItem(cart, id, 1); save(); renderCart(); closeAll(); openDrawer(); });
  }

  function orderText(orderId) {
    const t = C.totals(cart, PRODUCTS, coupon);
    const lines = cart.map((i) => { const p = byId(i.id); return `• ${p.name} × ${i.qty} = ${fmt(p.price * i.qty)}`; });
    return [`طلب من ZIG Tech Store${orderId ? " — رقم الطلب " + orderId : ""}`, ...lines,
      `المجموع الفرعي: ${fmt(t.subtotal)}`,
      t.discount ? `الخصم (${coupon.toUpperCase()}): -${fmt(t.discount)}` : null,
      `الشحن: ${t.shipping ? fmt(t.shipping) : "مجاني"}`,
      `ضريبة 15%: ${fmt(t.vat)}`, `الإجمالي: ${fmt(t.total)}`].filter(Boolean).join("\n");
  }

  function renderCart() {
    const t = C.totals(cart, PRODUCTS, coupon);
    $("#cartCount").textContent = t.count;
    $("#cartItems").innerHTML = cart.length ? cart.map((i) => {
      const p = byId(i.id);
      return `<div class="cart-item"><div><b>${p.name}</b><br><small>${fmt(p.price)}</small></div>
        <div class="qty"><button data-dec="${p.id}" aria-label="تقليل">−</button><span>${i.qty}</span><button data-inc="${p.id}" aria-label="زيادة">+</button></div>
        <button class="remove" data-remove="${p.id}">حذف</button><b>${fmt(p.price * i.qty)}</b></div>`;
    }).join("") : "<p>السلة فارغة. أضف منتجًا لتبدأ.</p>";
    $("#summary").innerHTML = `
      <div><dt>المجموع الفرعي</dt><dd>${fmt(t.subtotal)}</dd></div>
      ${t.discount ? `<div><dt>الخصم</dt><dd>-${fmt(t.discount)}</dd></div>` : ""}
      <div><dt>الشحن ${t.freeShipping ? "(مجاني ✓)" : ""}</dt><dd>${t.shipping ? fmt(t.shipping) : "مجاني"}</dd></div>
      <div><dt>ضريبة القيمة المضافة 15%</dt><dd>${fmt(t.vat)}</dd></div>
      <div class="grand"><dt>الإجمالي</dt><dd>${fmt(t.total)}</dd></div>`;
    $("#checkoutBtn").disabled = !cart.length;
    const wa = $("#waOrder");
    wa.href = cart.length ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText())}` : "#";
    wa.style.opacity = cart.length ? 1 : .45;
    document.querySelectorAll("[data-inc]").forEach((b) => b.onclick = () => { cart = C.addItem(cart, b.dataset.inc, 1); save(); renderCart(); });
    document.querySelectorAll("[data-dec]").forEach((b) => b.onclick = () => { const i = cart.find((x) => x.id === b.dataset.dec); cart = C.setQty(cart, b.dataset.dec, i.qty - 1); save(); renderCart(); });
    document.querySelectorAll("[data-remove]").forEach((b) => b.onclick = () => { cart = C.removeItem(cart, b.dataset.remove); save(); renderCart(); });
  }

  function checkout() {
    const t = C.totals(cart, PRODUCTS, coupon);
    $("#modalBody").innerHTML = `
      <h2>إتمام الطلب</h2><p>Checkout تجريبي — لا يوجد دفع حقيقي. الإجمالي <b>${fmt(t.total)}</b> شامل الضريبة.</p>
      <form id="checkoutForm">
        <label>الاسم الكامل<input required name="name" autocomplete="name"></label>
        <label>رقم الجوال<input required name="phone" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx"></label>
        <label>المدينة<input required name="city" placeholder="الرياض"></label>
        <label>العنوان<textarea name="address" rows="2"></textarea></label>
        <label>طريقة الدفع (تجريبي)
          <select name="pay" style="width:100%;padding:11px;border-radius:10px;background:var(--bg);color:var(--text);border:1px solid var(--line)">
            <option>عند الاستلام</option><option>تحويل بنكي</option><option>بطاقة (قريبًا)</option>
          </select></label>
        <button class="cta full" type="submit">تأكيد الطلب التجريبي</button>
      </form>`;
    closeDrawer(); openModal();
    $("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const orderId = "ZIG-" + Date.now().toString(36).toUpperCase();
      const text = orderText(orderId) + `\nالاسم: ${fd.get("name")}\nالجوال: ${fd.get("phone")}\nالمدينة: ${fd.get("city")}`;
      $("#modalBody").innerHTML = `
        <div class="success"><h2>تم إنشاء طلبك التجريبي ✓</h2>
        <p>رقم الطلب: <b>${orderId}</b><br>الإجمالي: <b>${fmt(t.total)}</b></p>
        <p>ده تأكيد تجريبي من غير دفع. لإرسال الطلب فعليًا لفريق ZIG Tech:</p>
        <a class="wa full" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}">إرسال الطلب واتساب</a></div>`;
      cart = []; coupon = ""; $("#coupon").value = ""; save(); renderCart();
    });
  }

  const openDrawer = () => { $("#drawer").hidden = false; $("#overlay").hidden = false; };
  const closeDrawer = () => { $("#drawer").hidden = true; if ($("#modal").hidden) $("#overlay").hidden = true; };
  const openModal = () => { $("#modal").hidden = false; $("#overlay").hidden = false; };
  const closeAll = () => { $("#modal").hidden = true; $("#drawer").hidden = true; $("#overlay").hidden = true; };

  $("#cartBtn").addEventListener("click", openDrawer);
  $("#overlay").addEventListener("click", closeAll);
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  $("#search").addEventListener("input", renderGrid);
  $("#sort").addEventListener("change", renderGrid);
  $("#checkoutBtn").addEventListener("click", checkout);
  $("#coupon").value = coupon;
  $("#applyCoupon").addEventListener("click", () => {
    coupon = $("#coupon").value.trim();
    const t = C.totals(cart, PRODUCTS, coupon);
    $("#couponMsg").textContent = !coupon ? "" : t.couponValid ? "تم تطبيق خصم 10% ✓" : "الكود غير صالح.";
    if (!t.couponValid) coupon = "";
    save(); renderCart();
  });

  renderCats(); renderGrid(); renderCart();
})();
