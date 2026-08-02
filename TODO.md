# TODO: Backend Base URL — Centralized Config

## Task
Centralize the backend base URL and other common variables into a single config file (`js/config.js`) for easier future maintenance.

## New Architecture
- `js/config.js` now holds all shared globals:
  - `BACKEND_BASE_URL` — root of the deployed backend (`https://tamyokiy-backend.onrender.com`)
  - `API_BASE_URL` — REST API base (`BACKEND_BASE_URL` + `/api`)
  - `ETA_API_URL` — ETA prediction endpoint
  - `OPTIMIZATION_SERVICE_URL` — local route-optimization microservice (`http://localhost:5001`)
  - `APP_NAME`, `APP_FULL_NAME`, `APP_TAGLINE` — app identity constants
- `js/config.js` is loaded in the `<head>` of every page (before all other scripts), so its globals are available everywhere.

## Steps
- [x] Create `js/config.js` with centralized constants
- [x] Load `js/config.js` in `<head>` of all 59 pages (footer.html & sidebar.html are fragments — no `<head>`, not applicable)
- [x] Update `js/script.js` — `API_BASE_URL` now reads from config global (with fallback)
- [x] Update `js/eta.js` — `ETA_API_URL` now reads from config global (with fallback)
- [x] Remove duplicate inline `const API_BASE_URL` declarations in `register.html` & `insurance.html` (avoid redeclaration conflict with config global)
- [x] Convert `const API_BASE` declarations in 6 pages (carbon-dashboard, warehouse-forecast, tracking-live, sentiment-dashboard, anomaly-dashboard, chat) to reference `API_BASE_URL` from config
- [x] Refactor `admin-webhooks.html` to use `window.BACKEND_BASE_URL` from config
- [x] Refactor `driver-dashboard.html` optimization URL to use `OPTIMIZATION_SERVICE_URL` from config
- [x] Verify JS syntax (node --check passes for config.js, script.js, eta.js)
- [x] Verify no remaining duplicate `const API_BASE` / `const API_BASE_URL` hardcoded declarations

## Remaining (optional / future work)
- [ ] Many HTML pages still hardcode `https://tamyokiy-backend.onrender.com/api/...` inline in `fetch()` calls (~331 occurrences). These were intentionally left as-is for the "lighter touch" refactor. They can be migrated over time to use `${API_BASE_URL}/...` for full centralization.

