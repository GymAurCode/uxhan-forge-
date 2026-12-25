import { NextResponse, type NextRequest } from 'next/server';

import { backendConfigured, callBackend, clientKey, limited, supportEmail } from '@server';

// POST /api/account-deletion/confirm
//
// Body: { token: string, intent?: 'confirm' | 'cancel' }
//
// The token only exists inside the email sent to the account's inbox, and the
// backend stores just its hash. Confirming it is what proves the requester owns
// the account; the backend then runs the same deletion the app's "Delete
// account" button runs. Replaying a token always fails (single use).

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NO_STORE = { 'cache-control': 'no-store' };

export async function POST(request: NextRequest) {
  const throttle = limited(`deletion-confirm:${clientKey(request)}`, 30, 60);
  if (throttle.limited) {
    return NextResponse.json({
      ok: false,
      status: 'throttled',
      error: 'Too many attempts. Please wait a moment and try again.',
      supportEmail,
    }, { status: 429, headers: { ...NO_STORE, 'retry-after': String(throttle.retryAfterSeconds) } });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, status: 'invalid_body', error: 'Send the request as JSON.' }, { status: 400, headers: NO_STORE });
  }

  const token = typeof body.token === 'string' ? body.token.trim() : '';
  if (token.length < 20) {
    return NextResponse.json({
      ok: false,
      status: 'invalid_token',
      error: 'This link is not complete. Open the full secure link from your support message again, or request a new one.',
    }, { status: 400, headers: NO_STORE });
  }

  const intent = body.intent === 'cancel' ? 'cancel' : 'confirm';

  if (!backendConfigured()) {
    return NextResponse.json({
      ok: false,
      status: 'not_configured',
      error: `The deletion service is not connected in this deployment. Please email ${supportEmail} and we will complete your request.`,
      supportEmail,
    }, { status: 503, headers: NO_STORE });
  }

  const result = await callBackend(`/account-deletion/${intent}`, { token });

  if (result.ok) {
    const data = result.data ?? {};
    return NextResponse.json({
      ok: true,
      status: typeof data.status === 'string' ? data.status : intent === 'cancel' ? 'cancelled' : 'verified',
      message: typeof data.message === 'string' ? data.message : undefined,
      slaDays: data.slaDays,
      supportEmail,
    }, { status: 200, headers: NO_STORE });
  }

  if (result.status === 409 || result.status === 400) {
    return NextResponse.json({
      ok: false,
      status: typeof result.data?.status === 'string' ? result.data.status : 'invalid_token',
      error: typeof result.data?.error === 'string'
        ? result.data.error
        : 'This link cannot be used. Request a new one from the account deletion page.',
      supportEmail,
    }, { status: result.status === 409 ? 409 : 400, headers: NO_STORE });
  }

  return NextResponse.json({
    ok: false,
    status: 'unavailable',
    error: `We could not reach the deletion service just now. Your request is still recorded — please try again in a moment, or email ${supportEmail}.`,
    supportEmail,
  }, { status: 502, headers: NO_STORE });
}
