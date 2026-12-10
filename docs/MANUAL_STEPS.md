# Manual Steps (erxes 3.0 Admin Configuration — KUVCAS)

Because `erxes (3.0)` is currently **NOT SET** for KUVCAS, the following backend/admin tasks must be configured in erxes 3.0 once provisioned:

## [1.2] Payment setup (QPay, Pocket Zero, Sono, Bank Card)
- **Admin path:** `Settings → Payments → QPay` (and `Pocket Zero`, `Sono`, `Bank Card` gateways)
- **Steps:**
  1. Enter KUVCAS QPay merchant credentials and link bank settlement account (`5212014916`, Зоригтхүү Билгүүдэй).
  2. Configure Pocket Zero and Sono (`Kuvcas.mn`) installment gateway credentials via erxes secrets / environment variables — never hard-code tokens.
  3. Configure webhook callback URLs for automatic order status transition (`pending_payment` → `confirmed`).

## [1.3] eBarimt setup
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- **Steps:**
  1. Connect KUVCAS PosAPI endpoint, TIN / register number, and Peace Mall / Tara Center branch codes.
  2. Enable both Individual and Organization (НӨАТ) receipt modes.

## [1.4] Delivery zones & order statuses (erxes backend sync)
- Storefront delivery zones (`9,000₮` UB 24–48h / 18:00 next-morning cutoff, free pickup at Peace Mall 6F 607 & Tara Center 2F B-235, countryside cargo) and 7-stage order lifecycle (including 72-hour size exchange) are configured in [`src/lib/order-config.ts`](../src/lib/order-config.ts).
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses` — mirror these zones and status codes in erxes once provisioned.

## [1.5] Live test order from cart to receipt
- Storefront cart → delivery zone fee calculation → eBarimt РД → printable Order Receipt (`KVC-...`) is implemented and verified locally.
- Once `[1.2]` and `[1.3]` are active in erxes 3.0, place a live QPay test order and verify PosAPI eBarimt receipt generation.
