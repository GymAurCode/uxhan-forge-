'use client';

// Between paint and hydration the document may briefly show the environment's
// raw query string (Next keeps it in its inline flight payload before it is
// consumed). Scrubbing it here — before hydration, on the confirmation route
// only — keeps the one-time token out of the rendered DOM entirely.
export function ScrubQueryParam({ name }: { name: string }) {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has(name)) {
      window.history.replaceState(window.history.state, '', url.pathname);
    }
  } catch {
    /* history unavailable (sandboxed frame): nothing to scrub */
  }
  return null;
}
