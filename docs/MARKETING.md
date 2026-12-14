# BillMoCo Express — Marketing & Feature Reference

> **Source of truth** for all BillMoCo Express marketing copy on the Redirection Innovation Inc. website and elsewhere.
> Review the Accuracy Notes section before publishing any customer-facing copy.

---

## Brand

- **Flagship product of:** Redirection Innovation Inc.
- **Tagline:** Pabili, Food Order, Bayad-Bills at Pahatid
- **Brand note (LOCKED):** NEVER use `"siaho"` or `"pasabay"` in any marketing copy, UI text, or code. Always use the four official service names below.

### The four official service names

| Service | Meaning |
|---|---|
| **Pabili** | Buy-for-me (grocery, palengke, sari-sari store, shops) |
| **Food Order** | Restaurant / eatery / karinderya ordering |
| **Bayad-Bills** | Bills payment (electricity, water, internet, telco, SSS, Pag-IBIG, PhilHealth, etc.) |
| **Pahatid** | Send package / documents (rider delivers, no purchase) |

---

## 1. Core Features

| Feature | Detail |
|---|---|
| 4 core services | Pabili, Food Order, Bayad-Bills, Pahatid |
| PWA + Messenger-first | Installable Progressive Web App (standalone display) that also runs in the Facebook Messenger in-app browser. Guest-friendly — no login required to order. |
| Smart Paste / Chat-to-Form | Paste a Tagalog/Taglish Messenger chat → auto-fills the order (rule-based parser + optional AI Edge Function). Auto-detects service type, items, quantity (even number-words like *dalawa*), store, name, phone, address, and amount. |
| Camera AI (OCR) | Photo/scan of a handwritten list fills the order form. |
| GPS distance-based transparent pricing | Drop-off pin → distance → transparent service fee, with a quote shown **before** submitting. |
| QR-code entry | Scan to open a specific service (`/?service=...`) or link a Messenger user ID. |
| Live rider map (Owner) | Leaflet + OpenStreetMap live tracking of online riders across the service area, filterable by town and barangay. |
| Barangay-level rider insights | Owner sees online-rider counts per barangay (98 barangays mapped), with "location unknown" handling. |
| Online receipt | Shareable public receipt page (`/receipt/:code`) via a secure read-only lookup. |
| Digital + thermal receipts (merchants) | Copy/share receipt to Messenger, or print a 58mm thermal receipt. |
| SOS emergency button | Triple-tap rider safety alert with GPS, pushed live to the Owner dashboard. |
| Partner merchant storefronts | Shareable mini-store (`/m/:slug`) with a Mini-POS basket, QR + share link, and checkout handoff. |
| Owner billing/invoices | Auto-generated merchant invoices (weekly or every-15-days billing cycle). |

---

## 2. User Roles

### 👤 Customer (`/`)
- Guest-friendly ordering — no mandatory signup.
- Uses all 4 services; gets a transparent fee preview, order code (`BMC-XXXXXXXX`), and receipts.

### 🛵 Rider (`/rider`, `/rider/wallet`)
- **Whitelist-only** access (Owner authorizes each rider — no public signup).
- **Same-town first-accept dispatch** — the first available rider in the same town to accept wins the job (atomic claim, no double-booking).
- Status progression: assigned → in progress → out for delivery → completed.
- Live map navigation, proof-of-delivery photo, SOS safety button.

### 🏪 Merchant (partner storefronts, `/m/:slug`)
- Managed by Owner; own storefront page, item catalog, GCash payment info, receipts, and cycle-based billing.

### 🛠️ Owner / Admin (`/owner` or `/admin`)
- Full command center: real-time order monitoring, rider whitelist management, live map, pricing configuration, merchant management, invoices/settlement, and live SOS alerts.

---

## 3. Services Offered

- **Pabili** — Buy anything for you (grocery, market, sari-sari store, shops).
- **Food Order** — Restaurant / eatery / karinderya ordering with special instructions.
- **Bayad-Bills** — Pay utilities & bills with bill photo upload.
- **Pahatid** — Send packages/documents (rider delivers, no purchase) — optional heavy-load add-on (**+₱20**).

Supporting extras: Smart Paste ordering, Camera AI list-scanning, partner storefronts, GCash direct merchant payment, digital/print receipts.

---

## 4. Target Towns / Areas

**District 4, Nueva Ecija, Philippines** — 5 municipalities:

- Cabiao
- San Antonio
- San Isidro
- Jaen
- Gapan

Coverage spans **98 barangays** across these towns (Cabiao 23, San Antonio 16, San Isidro 9, Jaen 27, Gapan 23). Each rider is assigned a home town, and dispatch is strictly **same-town**.

---

## 5. Payment & Fee Model

- **Cash on Delivery (COD)** — pay the rider on delivery.
- **GCash (direct merchant payment)** — for partner merchants: the system shows the merchant's GCash number + copy button and optional GCash QR. The **customer pays the merchant directly**; confirmation is **manual**. The system does not automatically process GCash.
- **Transparent fee model** — distance-based service fee (base fee + per-step distance rate + optional heavy-load add-on).
  - **Pass-through item/bill money is kept strictly separate from the service fee.**
  - Commission applies **only to the service fee**.
  - **Pahatid** has **no abono / pass-through money** — service fee only.
- **Rider remittance & settlement** — commission ledger for rider earnings vs. platform share; merchant invoice billing.

---

## ⚠️ Accuracy Flags (read before publishing)

Avoid copy that over-promises. These items are demo-limited or pending in the current build:

1. **Rider Wallet** is currently a **demo state (in-memory)** — it shows *"Demo lamang: local (hindi pa naka-save sa database)."* A persistent ledger is a documented follow-up. **Do not** claim a live, saved rider wallet.
2. **Merchant invoices** are computed in the Owner panel, but there is **no automated payout integration**. GCash flow = display (number/QR) + **manual** payment confirmation. **Do not** claim automated GCash processing or automated payouts.
3. **Rider dispatch** = **same-town first-accept + manual accept**. The 45-second auto-offer waterfall and auto-offline are noted as not fully wired in `docs/STATE.md`. **Do not** advertise an automated waterfall dispatch.
4. **Rider access** is whitelist-enforced by DB row existence — there is **no** public rider signup.

---

## Copy Rules (strict)

1. Use **only** the four official service names. Never write "siaho" or "pasabay".
2. Keep pass-through item/bill money **separate** from the service fee; note **Pahatid** has **no** abono/pass-through money.
3. Frame **GCash** as **direct merchant payment** (number/QR + manual confirmation).
4. Frame **rider dispatch** as **same-town first-accept**.
5. Do **not** promise automated GCash processing, automated payouts, live persistent rider-wallet ledgers, or a 45-second auto-offer waterfall.
