'use client';

import { useState, type FormEvent } from 'react';
import { AlertTriangle, ArrowUpRight, CheckCircle2, Info, LoaderCircle, MailCheck } from 'lucide-react';
import { support } from '../data/site';

type State = 'idle' | 'sending' | 'accepted' | 'error';

const EMAIL = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[a-zA-Z]{2,}$/;

// The public request form (no account, no login required).
//
// Submitting this does NOT delete anything. It records a deletion request with
// the Taqwa Habit backend for staff review. Support verifies ownership of the
// account email (they may contact the address you provide) and then runs the
// same transactional deletion the app's Delete account button uses. The same
// answer is shown whether or not an account exists, so the form cannot be used
// to discover who has an account.
export function DeletionRequestForm() {
  const [email, setEmail] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);
  const [honey, setHoney] = useState('');
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');
  const [slaDays, setSlaDays] = useState(7);
  const [supportEmail, setSupportEmail] = useState(support);
  const [invalid, setInvalid] = useState<'email' | 'ack' | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim().toLowerCase();

    if (!EMAIL.test(value)) {
      setInvalid('email');
      setState('error');
      setMessage('Enter the email address you use for Taqwa Habit, for example name@example.com.');
      return;
    }
    if (!acknowledged) {
      setInvalid('ack');
      setState('error');
      setMessage('Please tick the box to confirm you want to delete this account.');
      return;
    }
    setInvalid(null);
    setState('sending');
    setMessage('');

    try {
      const response = await fetch('/api/account-deletion/request', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ email: value, acknowledge: true, website: honey }),
      });
      const data = await response.json().catch(() => ({}));
      if (data?.supportEmail) setSupportEmail(String(data.supportEmail));
      if (typeof data?.slaDays === 'number' && Number.isFinite(data.slaDays)) setSlaDays(data.slaDays);
      if (response.ok && data?.ok) {
        setState('accepted');
        setMessage(String(data.message ?? 'Your request has been recorded for support review.'));
        setEmail('');
        setAcknowledged(false);
      } else {
        setState('error');
        setMessage(String(data?.error ?? `Something went wrong. Please email ${support} and we will handle it directly.`));
      }
    } catch {
      setState('error');
      setMessage(`We could not send your request — check your connection and try again, or email ${support}.`);
    }
  }

  if (state === 'accepted') {
    return <div className="panel glass deletion-form deletion-form-done" role="status" aria-live="polite">
      <p className="deletion-form-icon" data-tone="success"><MailCheck size={26} aria-hidden="true" /></p>
      <h2>Request received</h2>
      <p>{message}</p>
      <p>Our support team reviews the queue and aims to complete verified requests within {slaDays} days. We may email the account address you gave us to confirm ownership before deleting anything.</p>
      <p className="deletion-form-muted">Need an update or want to email us directly? Write to <a href={'mailto:' + supportEmail}>{supportEmail}</a> from the account&apos;s email address. To submit another request, <button className="text-link" type="button" onClick={() => { setState('idle'); setMessage(''); }}>start again</button>.</p>
    </div>;
  }

  return <form className="panel glass deletion-form" onSubmit={submit} noValidate>
    <h2>Request deletion by email</h2>
    <p id="deletion-form-note">Enter the email address registered to your Taqwa Habit account. We record your request for our support team, who verify ownership (we may email that address) and then permanently delete the account. Nothing is deleted until ownership is confirmed.</p>

    <label htmlFor="deletion-email">Account email address</label>
    <input
      id="deletion-email"
      name="email"
      type="email"
      autoComplete="email"
      inputMode="email"
      required
      maxLength={254}
      placeholder="name@example.com"
      value={email}
      aria-describedby="deletion-form-note"
      aria-invalid={invalid === 'email' || undefined}
      onChange={event => { setEmail(event.target.value); setInvalid(null); }}
    />

    {/* Honeypot: hidden from people and assistive tech, filled by bots. */}
    <div className="deletion-honeypot" aria-hidden="true">
      <label htmlFor="deletion-website">Website</label>
      <input id="deletion-website" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={event => setHoney(event.target.value)} />
    </div>

    <label className="deletion-check">
      <input type="checkbox" checked={acknowledged} aria-invalid={invalid === 'ack' || undefined} onChange={event => { setAcknowledged(event.target.checked); setInvalid(null); }} />
      <span>I want to delete the Taqwa Habit account linked to this email address, and I understand it cannot be undone.</span>
    </label>

    <button className="button primary" type="submit" disabled={state === 'sending'}>
      {state === 'sending' ? <><LoaderCircle size={17} className="spin" aria-hidden="true" /> Sending…</> : <>Request account deletion <ArrowUpRight size={17} aria-hidden="true" /></>}
    </button>

    <div aria-live="polite" className="deletion-form-feedback">
      {state === 'error' && <p className="deletion-alert" data-tone="error"><AlertTriangle size={16} aria-hidden="true" /> {message}</p>}
      {state === 'sending' && <p className="deletion-form-muted"><LoaderCircle size={15} className="spin" aria-hidden="true" /> Recording your request…</p>}
      {(state === 'idle') && <p className="deletion-form-muted"><Info size={15} aria-hidden="true" /> Requests are rate-limited to protect accounts. You can also email <a href={'mailto:' + supportEmail}>{supportEmail}</a> at any time.</p>}
    </div>
  </form>;
}

export function DeletionDone({ title, body }: { title: string; body: string }) {
  return <div className="panel glass deletion-form deletion-form-done" role="status">
    <p className="deletion-form-icon" data-tone="success"><CheckCircle2 size={26} aria-hidden="true" /></p>
    <h2>{title}</h2>
    <p>{body}</p>
  </div>;
}
