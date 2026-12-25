'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowLeft, CheckCircle2, LoaderCircle, ShieldCheck, Trash2 } from 'lucide-react';
import { support } from '../data/site';

type Phase = 'checking' | 'ready' | 'busy' | 'done' | 'cancelled' | 'failed' | 'offline' | 'missing';

const supportEmail = support;

// The emailed confirmation link lands here with ?token=…
//
// The token is the proof that the person clicking owns the account inbox. It is
// single-use and the backend stores only its hash. We post it to our own route
// handler, which calls the backend; the deletion then runs through the very same
// code path as the app's Delete account button.
export function DeletionConfirm() {
  const [phase, setPhase] = useState<Phase>('checking');
  const [message, setMessage] = useState('');
  const [sla, setSla] = useState<number | null>(null);
  const [showCancel, setShowCancel] = useState(false);
  const started = useRef(false);
  // Read on the client only: the token stays out of the HTML and the server logs.
  const token = useRef('');

  useEffect(() => {
    token.current = new URLSearchParams(window.location.search).get('token') ?? '';
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!new URLSearchParams(window.location.search).get('token')) {
        setPhase('missing');
        return;
      }
      try {
        const response = await fetch('/api/account-deletion/status', { headers: { accept: 'application/json' } });
        const data = await response.json().catch(() => ({}));
        if (cancelled) return;
        setPhase(data?.ready ? 'ready' : 'offline');
      } catch {
        if (!cancelled) setPhase('offline');
      }
    })();
    return () => { cancelled = true; };
  }, []);

  async function confirmDeletion() {
    if (started.current) return;
    if (!token.current) {
      setPhase('missing');
      return;
    }
    started.current = true;
    setPhase('busy');
    setMessage('');
    try {
      const response = await fetch('/api/account-deletion/confirm', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ token: token.current, intent: 'confirm' }),
      });
      const data = await response.json().catch(() => ({}));
      if (data?.slaDays) setSla(Number(data.slaDays));
      if (response.ok && data?.ok) {
        setPhase('done');
        setMessage(String(data.message ?? 'Your request is confirmed.'));
      } else {
        setPhase('failed');
        setMessage(String(data?.error ?? `We could not confirm this request. Please email ${supportEmail}.`));
        started.current = false;
      }
    } catch {
      setPhase('failed');
      setMessage(`We could not reach the deletion service. Please try again, or email ${supportEmail}.`);
      started.current = false;
    }
  }

  async function cancelRequest() {
    if (!token.current) {
      setPhase('missing');
      return;
    }
    setPhase('busy');
    try {
      const response = await fetch('/api/account-deletion/confirm', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ token: token.current, intent: 'cancel' }),
      });
      if (response.ok) {
        setPhase('cancelled');
      } else {
        setPhase('failed');
        setMessage(`We could not cancel it automatically. Please email ${supportEmail} and we will cancel it for you.`);
      }
    } catch {
      setPhase('failed');
      setMessage(`We could not cancel it automatically. Please email ${supportEmail}.`);
    }
  }

  if (phase === 'missing') return <div className="panel glass deletion-form" role="alert">
    <p className="deletion-form-icon" data-tone="warning"><AlertTriangle size={26} aria-hidden="true" /></p>
    <h2>This link is incomplete</h2>
    <p>Open the complete link from your email (or support message) exactly as it was sent — some email apps cut long links in half.</p>
    <div className="actions deletion-actions"><Link className="button primary" href="/delete-account">Request account deletion</Link></div>
  </div>;

  if (phase === 'done') return <div className="panel glass deletion-form deletion-form-done" role="status">
    <p className="deletion-form-icon" data-tone="success"><CheckCircle2 size={28} aria-hidden="true" /></p>
    <h2>Your account has been deleted</h2>
    <p>{message || 'The account linked to this request and the data stored with it have been permanently deleted.'}</p>
    <p className="deletion-form-muted">Any device still signed in has been signed out. You can now close this page.</p>
    <div className="actions deletion-actions">
      <Link className="button primary" href="/">Back to Uxhan Forge</Link>
      <Link className="button glass" href="/apps/taqwa-habit">About Taqwa Habit</Link>
    </div>
  </div>;

  if (phase === 'cancelled') return <div className="panel glass deletion-form deletion-form-done" role="status">
    <p className="deletion-form-icon"><ShieldCheck size={28} aria-hidden="true" /></p>
    <h2>Request cancelled</h2>
    <p>Nothing was deleted. Your Taqwa Habit account and data are exactly as they were.</p>
    <div className="actions deletion-actions"><Link className="button primary" href="/apps/taqwa-habit/delete-account">Back to account deletion</Link></div>
  </div>;

  if (phase === 'offline') return <div className="panel glass deletion-form" role="alert">
    <p className="deletion-form-icon" data-tone="warning"><AlertTriangle size={26} aria-hidden="true" /></p>
    <h2>The deletion service is not connected here</h2>
    <p>Online confirmation is not enabled in this deployment, so this link cannot complete the deletion by itself. Nothing has been lost or changed.</p>
    <p>Please email <a href={'mailto:' + supportEmail}>{supportEmail}</a> with the address you use for Taqwa Habit; support can see your confirmed request and will finish it. You can also delete the account from inside the app under Settings → Account.</p>
    <div className="actions deletion-actions"><Link className="button glass" href="/apps/taqwa-habit/delete-account"><ArrowLeft size={16} aria-hidden="true" /> Back</Link></div>
  </div>;

  if (phase === 'failed') return <div className="panel glass deletion-form" role="alert">
    <p className="deletion-form-icon" data-tone="error"><AlertTriangle size={26} aria-hidden="true" /></p>
    <h2>This link could not be used</h2>
    <p>{message}</p>
    <p className="deletion-form-muted">If you still want to delete your account, submit a request from the account deletion page or email support.</p>
    <div className="actions deletion-actions">
      <Link className="button primary" href="/delete-account">Request account deletion</Link>
      <a className="button glass" href={'mailto:' + supportEmail}>Email support</a>
    </div>
  </div>;

  return <div className="panel glass deletion-form deletion-confirm">
    <p className="deletion-kicker">Confirm deletion</p>
    <h2>Delete your Taqwa Habit account?</h2>
    <p>Confirming now permanently deletes the account and the data stored with it. This cannot be undone.</p>
    <ul className="deletion-confirm-list">
      <li>Account, profile and worship records are removed.</li>
      <li>Support conversations you started stay with support, detached from your account.</li>
      <li>Legal or provider-retention records may outlive the account for their required period.</li>
    </ul>
    {phase === 'checking' ? <p className="deletion-form-muted"><LoaderCircle size={15} className="spin" aria-hidden="true" /> Checking the deletion service…</p> : null}
    {phase === 'busy' ? <p className="deletion-form-muted"><LoaderCircle size={16} className="spin" aria-hidden="true" /> Deleting the account… please keep this page open.</p> : null}
    <div className="deletion-confirm-actions">
      {!showCancel ? <>
        <button className="button primary" type="button" disabled={phase !== 'ready'} onClick={confirmDeletion}>
          <Trash2 size={17} aria-hidden="true" /> Delete permanently
        </button>
        <button className="button glass" type="button" onClick={() => setShowCancel(true)} disabled={phase === 'busy'}>Keep my account</button>
      </> : <>
        <p className="deletion-form-muted">Cancel this request? Nothing will be deleted.</p>
        <button className="button primary" type="button" onClick={cancelRequest}>Yes, cancel it</button>
        <button className="button glass" type="button" onClick={() => setShowCancel(false)}>Go back</button>
      </>}
    </div>
    <p className="deletion-form-muted">{sla ? `Verified requests are completed within ${sla} days.` : 'Never share this link. If you did not expect it, ignore it — doing nothing leaves your account untouched.'}</p>
  </div>;
}
