/**
 * Resolves the API base URL with the following priority:
 *  1. window.__APP_CONFIG__.API_BASE_URL  (runtime — injected by Docker entrypoint)
 *  2. import.meta.env.VITE_API_BASE_URL   (build-time — local .env file)
 *  3. Hard-coded fallback for local dev
 */
const API_BASE_URL: string =
  window.__APP_CONFIG__?.API_BASE_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:8001';

export const SSE_URL = `${API_BASE_URL}/mockoon-admin/events`;

