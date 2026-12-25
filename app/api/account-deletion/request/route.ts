import { NextResponse, type NextRequest } from 'next/server';

import { backendConfigured, callBackend, clientKey, limited, supportEmail } from '@server';

// POST /api/account-deletion/request
//
// Body: { email: string, acknowledge: true, website?: string (honeypot) }
//
// Forwards a deletion request to the Taqwa Habit backend's existing
// POST /account-deletion/request endpoint. The backend records a
// PENDING_VERIFICATION request for support review; it does not delete anything
// from this call. Whether or not an account exists with that address, this
// endpoint returns the same answer, so it cannot be used to discover who has an
// account.
//
// This is a server route so that the backend address stays out of the browser
// bundle and so we can validate/throttle requests before forwarding.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FALLBACK_MESSAGE = 'If an account is linked to that email address, your request has been recorded for support review.';

function sameAnswer(extra: Record<string, unknown> = {}) {
  return NextResponse.json({
    ok: true,
    status: 'accepted',
    message: FALLBACK_MESSAGE,
    supportEmail,
    ...extra,
  }, { status: 202, headers: { 'cache-control': 'no-store' } });
}

export async function POST(request: NextRequest) {
  const throttle = limited(`deletion-request:${clientKey(request)}`, 6, 60 * 60);
  if (throttle.limited) {
    return NextResponse.json({
      ok: false,
      status: 'throttled',
      error: 'Too many requests from this connection. Please try again later, or email support and we will help directly.',
      supportEmail,
      retryAfterSeconds: throttle.retryAfterSeconds,
    }, { status: 429, headers: { 'cache-control': 'no-store', 'retry-after': String(throttle.retryAfterSeconds) } });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, status: 'invalid_body', error: 'Send the request as JSON.' }, { status: 400 });
  }

  // Honeypot: invisible to people, tempting to bots. Reject without forwarding.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({
      ok: false,
      status: 'invalid_request',
      error: 'This request could not be accepted.',
    }, { status: 400, headers: { 'cache-control': 'no-store' } });
  }

  if (body.acknowledge !== true) {
    return NextResponse.json({
      ok: false,
      status: 'acknowledgement_required',
      error: 'Please tick the box confirming you want to delete the account.',
    }, { status: 400, headers: { 'cache-control': 'no-store' } });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!/^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[a-z]{2,}$/i.test(email) || email.length > 254) {
    return NextResponse.json({
      ok: false,
      status: 'invalid_email',
      error: 'Enter the email address you use for Taqwa Habit, for example name@example.com.',
    }, { status: 400, headers: { 'cache-control': 'no-store' } });
  }

  if (!backendConfigured()) {
    // No backend URL in this deployment: be honest and keep the user moving.
    return NextResponse.json({
      ok: false,
      status: 'not_configured',
      error: `Online requests are not connected in this deployment. Please email ${supportEmail} with the address you use for Taqwa Habit and we will start the deletion for you.`,
      supportEmail,
    }, { status: 503, headers: { 'cache-control': 'no-store' } });
  }

  const result = await callBackend('/account-deletion/request', { email, acknowledge: true, source: 'WEBSITE' });

  if (result.ok) {
    return sameAnswer({
      message: typeof result.data?.message === 'string' ? result.data.message : FALLBACK_MESSAGE,
      supportEmail: typeof result.data?.supportEmail === 'string' ? result.data.supportEmail : supportEmail,
      slaDays: result.data?.slaDays,
      retryAfterSeconds: result.data?.retryAfterSeconds,
    });
  }

  if (result.status === 429) {
    return NextResponse.json({
      ok: false,
      status: 'throttled',
      error: 'Too many requests for that address just now. Please wait a little and try again.',
      supportEmail,
    }, { status: 429, headers: { 'cache-control': 'no-store' } });
  }
  if (result.status === 400) {
    return NextResponse.json({
      ok: false,
      status: typeof result.data?.status === 'string' ? result.data.status : 'invalid_request',
      error: typeof result.data?.error === 'string' ? result.data.error : 'Enter the email address you use for Taqwa Habit.',
    }, { status: 400, headers: { 'cache-control': 'no-store' } });
  }

  return NextResponse.json({
    ok: false,
    status: 'unavailable',
    error: `We could not reach the deletion service just now. Nothing has been lost — please try again in a moment, or email ${supportEmail} and we will handle it for you.`,
    supportEmail,
  }, { status: 502, headers: { 'cache-control': 'no-store' } });
}
