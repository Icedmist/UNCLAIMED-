# VeloxDx Dashboard — React + Tailwind + Recharts

Consumes `GET /api/diagnostics` (Laravel) — paginated, filterable by `device_id`, `lga`, `from/to`.

## Stack picked: React + Tailwind (Vite) + Recharts
- **Why React:** spec gave choice; Recharts is React-native; team familiarity.
- **Inertia note:** For a single Laravel app, move `src/` to `backend/resources/js` and render via `Inertia::render('Dashboard', ...)`. This repo uses standalone Vite + `/api` proxy for simplicity — same API contract, can be swapped to Inertia in 10 min (see footer in `Dashboard.jsx`).

## Quick start
```bash
cd dashboard
npm install
npm run dev    # http://localhost:5173  (proxies /api -> http://localhost:8000)
npm run build  # static dist/
```

Env: `VITE_API_URL=http://localhost:8000/api` if not proxying.

## Features
1. **Table** `src/components/TableView.jsx` — patient_id/device_id/timestamp/markers/synced, paginated, sortable by timestamp (client sort), filters by device/LGA/date via `Filters.jsx`.
2. **Summary** `src/components/SummaryView.jsx` — Recharts `LineChart` per day, `BarChart` per week, stacked `BarChart` per marker bands (Negative/Trace/+/++/+++ normalized).
3. **Map/List** `src/components/MapView.jsx` — group by `lga|clinic_location`, dummy coords `src/lib/gombe.js` for 11 Gombe LGAs; bubbles sized by count, list sorted by activity.
4. **CSV export** `src/lib/csv.js` + `ExportCSV.jsx` — exports *filtered* view (all rows on filter, not just page) with marker columns flattened, `veloxdx_{lga|device}_{date}.csv`.

## Components
- `lib/api.js` — `fetchDiagnostics()` + `mockDiagnostics()` fallback if API down.
- `lib/csv.js` — RFC4180 escape, `downloadCSV()`.
- `lib/gombe.js` — dummy lat/lng.
- `pages/Dashboard.jsx` — tabs (table/summary/map), filter state, pagination, `per_page=15` vs `200` for summary.

## API contract used
```
GET /api/diagnostics?device_id=&lga=&from=YYYY-MM-DD&to=YYYY-MM-DD&page=&per_page=
 -> {data:[{id,device_id,patient_id,timestamp,lga,markers:{},synced}], current_page, last_page, total}
```
