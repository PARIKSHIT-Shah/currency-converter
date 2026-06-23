# Ledger — Currency Watch
### Frontend-only MERN-style React app (no backend needed)

A currency tracker styled like a banker's ledger / airport split-flap board. Shows the strongest currency live, lets you keep a todo-style watchlist of currency pairs, and includes a quick converter.

---

## ✨ Features

- **Dashboard** — split-flap "Strongest Currency" hero board + ranked strength ledger of 29 currencies + watchlist preview
- **Watchlist** (the todo list) — add currency pairs to track, attach notes, check off when handled, filter Open/Done/All, delete
- **Converter** — convert any amount between currencies, swap direction, one-click add to watchlist
- **Live rates** — fetched from a free public API (open.er-api.com), refreshes every 5 minutes
- **Offline-safe** — falls back to static approximate rates if the API is unreachable, with a clear "Offline rates" indicator
- **Persistence** — watchlist saved to `localStorage`, survives refresh

---

## 🚀 Quick Start


Opens **http://localhost:3000**

No backend, no database, no `.env` needed — it's 100% frontend.

---

## 🗂 Project Structure

```
src/
├── App.js                       # Routes
├── index.js / index.css         # Entry + design tokens
├── context/
│   └── RatesContext.js          # Global state: rates, watchlist, localStorage
├── utils/
│   └── rates.js                 # API fetch, fallback rates, ranking + conversion math
├── components/
│   ├── Shell.js/css              # Top navigation bar
│   └── FlapBoard.js/css          # Signature "strongest currency" hero element
└── pages/
    ├── Dashboard.js/css          # Strength ledger + watchlist preview
    ├── Watchlist.js/css          # The todo list — add/check/filter/delete pairs
    └── Converter.js/css          # Currency converter
```

---

## 🌐 Data Source

Uses [open.er-api.com](https://www.exchangerate-api.com/docs/free) — no API key required, base currency USD. "Strongest currency" is calculated as the currency whose single unit is worth the most USD (i.e., the lowest USD→X rate).

## 🛠 Tech Stack

React 18 · React Router v6 · Axios · localStorage · Google Fonts (Fraunces, IBM Plex Mono, Inter)
