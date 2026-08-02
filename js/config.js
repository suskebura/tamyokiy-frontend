// ============================================================
// js/config.js
// 🔧 GLOBAL CONFIGURATION — common variables for the TAMYOKIY frontend
// ============================================================
// Centralizes shared constants (backend base URL, API endpoints, app
// identity, etc.) so they can be updated in ONE place for easy
// future maintenance.
//
// ⚠️ IMPORTANT: Load this file in the <head> of every page BEFORE
// any other script that uses these globals, e.g.:
//     <script src="js/config.js"></script>
// ============================================================

// ============================================================
// 🌐 BACKEND
// ============================================================

// Root URL of the deployed backend server.
window.BACKEND_BASE_URL = 'https://tamyokiy-backend.onrender.com';

// Base URL for all REST API endpoints (everything under /api).
window.API_BASE_URL = window.BACKEND_BASE_URL + '/api';

// ETA prediction service endpoint.
window.ETA_API_URL = window.API_BASE_URL + '/eta';

// Local route-optimization microservice (run as a separate process).
window.OPTIMIZATION_SERVICE_URL = 'http://localhost:5001';

// ============================================================
// 🏷️ APP IDENTITY
// ============================================================

window.APP_NAME = 'TAMYOKIY';
window.APP_FULL_NAME = 'TAMYOKIY Logistics';
window.APP_TAGLINE = 'Delivering Confidence. Driving Success. Connecting The Future.';

