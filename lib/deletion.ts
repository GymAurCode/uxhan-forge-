// Server-only helper for the route handlers that talk to the Taqwa Habit
// backend. The backend is the existing public API (see backend/README); its
// deletion endpoint records requests for support handling. The URL can be
// overridden with TAQWA_API_URL, and otherwise points at the deployed
// production API so requests are never silently dropped in production.

// Override with TAQWA_API_URL (or TAQWA_HABIT_API_URL) if the backend moves.
const DEFAULT_BACKEND_URL = 'https://taqwa-habit-production-a10b.up.railway.app';

/** Backend base URL, e.g. https://api.example.com (no trailing slash). */
export function backendBaseUrl(): string | null {
  const raw = process.env.TAQWA_API_URL || process.env.TAQWA_HABIT_API_URL || DEFAULT_BACKEND_URL;
  const value = raw.trim().replace(/\/+$/, '');
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) return null;
  return value;
}

export function backendConfigured(): boolean {
  return backendBaseUrl() !== null;
}

/** Public support address fallback for copy shown when delivery is unavailable. */
export const supportEmail = process.env.PUBLIC_SUPPORT_EMAIL || 'uxhanforge.support@gmail.com';

type ApiResult = { ok: boolean; status: number; data: Record<string, unknown> };

/**
 * Call the backend's public account-deletion endpoint.
 *
 * We deliberately do NOT send any shared secret: these endpoints are meant to
 * be publicly reachable (they are what a user's own browser would call), and
 * their safety comes from rate limits, secret staff tooling and single-use
 * tokens when confirmation is enabled — not from a key baked into a public
 * website.
 */
export async function callBackend(path: string, body: Record<string, unknown>): Promise<ApiResult> {
  const base = backendBaseUrl();
  if (!base) return { ok: false, status: 503, data: { error: 'not_configured' } };

  try {
    const response = await fetch(base + path, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        // Identifies this website in the backend's logs/rate limits.
        'x-requested-by': 'uxhanforge-website',
      },
      body: JSON.stringify(body),
      // Never hang a user's request on a slow backend.
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    let data: Record<string, unknown> = {};
    try {
      data = (await response.json()) as Record<string, unknown>;
    } catch {
      data = {};
    }
    return { ok: response.ok, status: response.status, data };
  } catch {
    return { ok: false, status: 502, data: { error: 'unreachable' } };
  }
}

// ---------------------------------------------------------------------------
// Minimal in-memory throttle for the route handlers.
//
// The backend already throttles per IP and per email. This adds a cheap
// first line of defence at the edge so a script cannot hammer the backend
// through us. Process-local by design (nothing to configure); Vercel may run
// several instances, which only makes the limit more permissive — the backend
// remains authoritative.
// ---------------------------------------------------------------------------
const buckets = new Map<string, { count: number; resetAt: number }>();

export function limited(key: string, max: number, windowSeconds: number): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
    }
    return { limited: false, retryAfterSeconds: 0 };
  }
  current.count += 1;
  if (current.count > max) {
    return { limited: true, retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000) };
  }
  return { limited: false, retryAfterSeconds: 0 };
}

/** Coarse client key — the network address, never stored, never logged. */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = (forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip')) || 'unknown';
  return ip.trim();
}
