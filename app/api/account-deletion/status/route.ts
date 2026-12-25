import { NextResponse, type NextRequest } from 'next/server';

import { backendConfigured, clientKey, limited } from '@server';

// GET /api/account-deletion/status?token=…
//
// Read-only connectivity probe used by the confirmation page so it can say
// "the deletion service is not connected in this deployment" honestly instead of
// offering a button that cannot work. It never inspects or consumes the token.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const throttle = limited(`deletion-status:${clientKey(request)}`, 60, 60);
  if (throttle.limited) {
    return NextResponse.json({ ok: false, ready: false }, { status: 429, headers: { 'cache-control': 'no-store' } });
  }
  return NextResponse.json({ ok: true, ready: backendConfigured() }, { headers: { 'cache-control': 'no-store' } });
}
