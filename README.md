# PFM-BOQ

Project Quantity Takeoff & BOQ Management System — React + Vite + Tailwind, Arabic RTL by default (EN/AR switch).

## Run locally (Windows)
1. Install Node.js 18+ from https://nodejs.org
2. In this folder: `npm install` then `npm run dev`
3. Open http://localhost:5173
Production build: `npm run build` (output in `dist/`).

## Structure
- `src/App.jsx` – state (projects, rows, undo/redo, save, CSV export)
- `src/components/` – MainLayout, Ribbon, Sidebar, SpreadsheetTable, ProjectSelector, SummaryCards
- `src/i18n/` – LangContext (direction switching) and strings (AR/EN)
- `src/data/model.js` – workspaces, columns, calculation formulas, sample data

## Formulas
gross = count × length × width × height (empty dims ignored) · net = gross − deduction · final = net × (1 + waste%)

## Connecting to FastAPI later
`vite.config.js` already proxies `/api` to `http://127.0.0.1:8000`. Replace the `data` state and `actions.save/open` in `App.jsx` with fetch calls.
Fonts load from Google Fonts; for fully offline use, place Cairo `.woff2` files locally and add `@font-face` in `index.css`.
