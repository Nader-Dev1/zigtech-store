# ZIG Tech Store — Tech E-commerce Website

A lightweight Arabic (RTL) e-commerce front-end for a technology company selling
networking, CCTV, attendance, VoIP and infrastructure equipment to businesses
in Saudi Arabia. Built with plain HTML/CSS/JavaScript — no build step, no
external images, no dependencies.

> **Demo notice:** All prices are illustrative demo prices, stock and ratings
> are sample data, and checkout is simulated — there is **no real payment**
> processing in this project. Orders can be sent to the store team via a
> pre-filled WhatsApp message.

## Features

- 16-product demo catalog (networking, CCTV/NVR, ZKTeco attendance, VoIP,
  structured cabling/fiber/racks, UPS & LED displays) in `products.js`
- Live search, category filtering and sorting (price / rating)
- Product detail modal with specs, stock state and rating
- Shopping cart drawer with quantity controls, persisted in `localStorage`
- Pricing engine in pure, testable `cart.js`:
  - Free shipping on orders ≥ 1,000 SAR (after discount), otherwise 49 SAR
  - Demo coupon `ZIG10` for 10% off
  - 15% Saudi VAT on discounted subtotal + shipping
- Simulated checkout form that generates an order number and summary
- "Send order via WhatsApp" with a pre-filled message (items + totals)
- Category SVG icons drawn locally — zero external image requests
- Responsive dark UI with ZIG Tech lime identity

## Run it

```bash
npm start          # serves on http://localhost:8080 (python3 http.server)
# or simply open index.html in a browser
```

## Tests

```bash
npm test           # node --test tests/cart.test.js
```

Covers cart add/merge, quantity updates, removal, free-shipping threshold,
coupon discount (including dropping below the free-shipping threshold),
invalid coupons, VAT calculation, and catalog integrity.

## Structure

| File | Purpose |
|---|---|
| `index.html` | Page shell: header, hero, toolbar, cart drawer, modal |
| `styles.css` | Dark + lime theme, responsive layout |
| `products.js` | Demo catalog data + categories |
| `cart.js` | Pure cart/pricing logic (browser + Node) |
| `app.js` | Rendering, search/filter/sort, cart UI, checkout, WhatsApp |
| `tests/cart.test.js` | Pricing/cart unit tests |

## Going to production

This is a front-end demo. To sell for real you would add:

1. A backend + database for products, stock and orders (e.g. Supabase/Firebase
   or a Node API), replacing the static `products.js` catalog.
2. A Saudi payment gateway (e.g. Moyasar, Tap, HyperPay) for mada/Apple Pay,
   with server-side amount verification — never trust client-side totals.
3. Real prices, VAT-inclusive display per Saudi e-commerce rules, shipping
   carrier integration, order emails/SMS, and an admin dashboard.
4. Authentication, order tracking, returns policy pages and analytics.

## License

MIT — see [LICENSE](LICENSE).
