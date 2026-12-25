// Server-only helpers for route handlers that talk to the Taqwa Habit backend.
//
// Separate from app/shared.ts because these read server-only environment
// variables (TAQWA_API_URL, PUBLIC_SUPPORT_EMAIL) and must never be bundled for
// the browser. Reached through the `@server` alias, see tsconfig.json.
export { backendConfigured, callBackend, clientKey, limited, supportEmail } from '../../lib/deletion';
