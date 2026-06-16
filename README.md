# TechStop IPTV — Next.js App

A premium, multi-page marketing site for TechStop IPTV, rebuilt from a single HTML file into a
**Next.js 14 (App Router)** project with separate components, **CSS Modules**, file-based routing,
and an **AED ⇄ USD currency toggle**.

## ✨ What's included

- **Real routing** — `/`, `/features`, `/plans`, `/guides`, `/about`, `/contact`, `/login`,
  `/free-trial`, `/checkout`, `/account`, `/admin`, `/disclaimer`, `/terms`, `/privacy`
  (plus a styled 404).
- **Accounts (Firebase) — Google sign-in** — users sign in with Google, pick a username, and see
  their subscription on a protected **`/account`** dashboard (IPTV username, password, server/M3U
  URL, plan, expiry — with copy buttons).
- **Link existing subscription** — a customer can enter their current IPTV username/password; a
  server route (`/api/xtream`) verifies it against the Xtream panel (Bronze `techstop.online:8080`,
  Gold `cf.techstop.me`) and auto-fills their expiry/status/connections.
- **Renew / Subscribe (bank transfer)** — pick **3 / 6 / 12 months**, see bank details, **upload a
  payment receipt** (Firebase Storage) and it sends the request to WhatsApp + logs it for the admin.
- **Admin panel (`/admin`)** — admin-only. List users and **push/edit/delete subscription details**
  (with 3/6/12-month expiry quick-set), and review **payment requests** with receipt links. Gated by
  an admin-email allowlist + Firestore/Storage rules.
  👉 **Setup is in [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md)** — the site runs without it (login
  just shows a "not configured" notice) until you add your keys.
- **Cart & WhatsApp checkout** — clicking *Order* on a plan adds it to a cart (persisted in
  `localStorage`, with a live count badge in the navbar). On `/checkout` the customer adjusts
  quantities and enters their **full name, email and WhatsApp number**; "Place Order on WhatsApp"
  opens a pre-filled message — itemised order + total + their details — addressed to your business
  WhatsApp number. No payment is taken online.
- **Client login** — a polished sign-in page (`/login`). It's a front-end mock: submitting shows
  an "account activation is handled by our team" notice with a WhatsApp CTA (no backend yet).
- **Setup guides** — `/guides` with step-by-step instructions per app/device (TiviMate, IPTV
  Smarters, Smart TV, Fire Stick, MAG/Formuler, VLC).
- **Free trial flow** — `/free-trial` with a dedicated request form.
- **Legal pack** — Disclaimer, Terms of Service and Privacy Policy pages (linked in the footer).
  ⚠️ These are good-faith boilerplate — have a lawyer review and tailor them before relying on them.
- **Component architecture** — every UI block is its own component with a co-located CSS Module
  under `src/components/<Name>/`.
- **Currency toggle** — prices are stored in AED and converted to USD on the fly at the fixed
  dirham peg (1 USD = 3.6725 AED). Choice is remembered in `localStorage`. Lives in the navbar,
  the plans section, and the comparison table.
- **Plans** — Bronze **AED 140 / year** and Gold **AED 200 / year**, each with **1 simultaneous
  connection**.
- **Added features** — animated count-up stats, scroll-reveal animations, image content showcase,
  marquee ticker, floating WhatsApp + back-to-top buttons, validated contact form with a
  "Send via WhatsApp" option, interactive FAQ accordion, and SEO metadata per page.
- **Images** — on-brand SVG artwork in `public/images` (hero device mockup, category posters,
  infrastructure graphic) so nothing depends on external hosts.
- **Fonts** — Orbitron + Inter via `next/font` (self-hosted, no layout shift).

## 🚀 Getting started

> Requires **Node.js 18.17+**.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

> To enable accounts/admin, follow [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) and create a
> `.env.local` (copy `.env.local.example`). Everything else works without it.

### Build for production

```bash
npm run build
npm start
```

## 🔧 Customise

| What | Where |
| --- | --- |
| Contact details, WhatsApp number, nav links, stats | `src/data/site.js` |
| Plan prices, features, comparison rows | `src/data/plans.js` |
| Currency / exchange rate | `src/context/CurrencyContext.jsx` |
| Features, core values | `src/data/features.js` |
| Testimonials | `src/data/testimonials.js` |
| FAQs | `src/data/faqs.js` |
| Showcase categories + images | `src/data/showcase.js` |
| Colours, fonts, design tokens | `src/app/globals.css` (`:root`) |

> **Heads up:** set your real WhatsApp number in `src/data/site.js` (`whatsapp`) — it currently
> contains a placeholder.

## 📁 Structure

```
src/
├─ app/
│  ├─ layout.js            # fonts, providers, navbar, footer, floating buttons
│  ├─ page.js              # Home
│  ├─ features/page.js
│  ├─ plans/page.js
│  ├─ guides/page.js
│  ├─ about/page.js
│  ├─ contact/page.js
│  ├─ login/page.js
│  ├─ free-trial/page.js
│  ├─ checkout/page.js
│  ├─ account/page.js · admin/page.js
│  ├─ disclaimer/page.js · terms/page.js · privacy/page.js
│  ├─ not-found.js
│  ├─ globals.css
│  └─ icon.svg             # favicon
├─ components/             # one folder per component (.jsx + .module.css)
├─ context/CurrencyContext.jsx
└─ data/                   # all editable content
public/images/             # SVG artwork
```
