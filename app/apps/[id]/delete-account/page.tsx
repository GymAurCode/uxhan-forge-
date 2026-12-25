import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail, ShieldCheck, Smartphone } from 'lucide-react';

import { Breadcrumbs, DeletionIndex, DeletionRequestForm, Heading, LegalLinks, StoreLink, StructuredData, apps, domain, legalFacts, pageJsonLd, pageMetadata, support, supportAddress } from '@shared';

// The public account-deletion page (Google Play's "Account deletion" URL).
//
// Requirements this page is built to satisfy:
//   • Loads for anyone — no app install, no sign-in, no JavaScript required to
//     read the instructions.
//   • Explains every way to delete an account, what is deleted, and what is
//     legitimately retained.
//   • Offers a real request form that records the request for staff review
//     (no automated email is sent); typing an address alone never deletes anything.
//   • Describes the in-app path truthfully (it exists, see the mobile app).

const app = apps.find(item => item.id === 'taqwa-habit')!;
const facts = legalFacts['taqwa-habit'].deletionFacts!;
const path = '/apps/taqwa-habit/delete-account';

export const metadata: Metadata = pageMetadata({
  title: 'Delete your Taqwa Habit account',
  description: 'Request permanent deletion of your Taqwa Habit account and data. Delete it inside the app under Settings → Account settings, or submit an email-based deletion request here. See exactly what is deleted and what is retained.',
  path,
  product: app,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: 'taqwa-habit' }];
}

const sections = [
  { id: 'start', label: 'Start here' },
  { id: 'in-app', label: 'In the app' },
  { id: 'request', label: 'Request by email' },
  { id: 'deleted', label: 'What is deleted' },
  { id: 'retained', label: 'What is kept' },
  { id: 'device', label: 'Your device' },
  { id: 'timeline', label: 'How long it takes' },
  { id: 'help', label: 'Need help' },
];

export default function Page() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Apps', href: '/apps' },
    { name: app.name, href: '/apps/' + app.id },
    { name: 'Delete account', href: path },
  ];
  const url = domain + path;
  const structured = [pageJsonLd({
    type: 'WebPage',
    id: url + '#page',
    url,
    name: 'Delete your Taqwa Habit account',
    description: 'How to permanently delete a Taqwa Habit account and data, from inside the app or by email request.',
    breadcrumbs: breadcrumbs.map(({ name, href }) => ({ name, item: domain + href })),
  })];

  return <div className="wrap inner deletion-page">
    <Breadcrumbs items={breadcrumbs} />
    <StructuredData data={structured} />
    <Heading eyebrow="Account & data" title="Delete your Taqwa Habit account">
      Choose how you want to delete it. Deleting is permanent: your profile, worship records and progress are
      removed from our servers and cannot be restored.
    </Heading>

    <div className="deletion-layout">
      <DeletionIndex items={sections} />

      <div className="deletion-body">
        <section id="start" className="panel glass deletion-section">
          <p className="deletion-kicker">Start here</p>
          <h2>Two ways to delete your account</h2>
          <p>Both end in the same place: your account and the records that belong to it are removed from the Taqwa Habit database. Use whichever is easier.</p>
          <div className="deletion-paths">
            <a className="deletion-path" href="#in-app">
              <span className="deletion-path-icon"><Smartphone size={20} aria-hidden="true" /></span>
              <strong>Inside the app</strong>
              <span>Fastest. Settings → Account settings → Delete account. Takes about a minute.</span>
              <span className="text-link">See the steps <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
            <a className="deletion-path" href="#request">
              <span className="deletion-path-icon"><Mail size={20} aria-hidden="true" /></span>
              <strong>From this page</strong>
              <span>No app needed. Submit the account email and our support team verifies ownership, then deletes the account.</span>
              <span className="text-link">Request deletion <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
          </div>
          <p className="deletion-note">
            <ShieldCheck size={16} aria-hidden="true" /> We only delete an account for the person who can prove they own it — by being signed in inside the app, by their password or Google session, or by confirming ownership of the account email with support. Entering an email address on its own never deletes anything.
          </p>
        </section>

        <section id="in-app" className="panel glass deletion-section">
          <p className="deletion-kicker">Recommended</p>
          <h2>Delete it inside the app</h2>
          <ol className="deletion-steps">
            <li><strong>Open Taqwa Habit</strong> and sign in to the account you want to delete.</li>
            <li><strong>Go to Settings</strong>, then open <em>Account settings</em>. The same option is listed under <em>Danger Zone</em>.</li>
            <li><strong>Choose Delete account</strong>, read what will be removed, and confirm with your password (or your Google session if you sign in with Google).</li>
            <li><strong>Confirm permanently.</strong> The app signs you out and removes its copies of your data from the phone.</li>
          </ol>
          <p>The in-app route is immediate and also clears the copy stored on your device. If the app is not installed on this device, use the email option below.</p>
          <div className="actions deletion-actions"><StoreLink /></div>
        </section>

        <section id="request" className="panel glass deletion-section deletion-request">
          <p className="deletion-kicker">No app required</p>
          <h2>Request deletion by email</h2>
          <p>Use this form if you no longer have access to the app. It records a deletion request in our support queue. Our team checks that you own the account (we may email the address you provide) and then permanently deletes it. Submitting the form alone does not delete anything.</p>
          <DeletionRequestForm />
          <p className="deletion-form-muted">Prefer plain email? Write to <a href={'mailto:' + support + '?subject=' + encodeURIComponent('Taqwa Habit account deletion request')}>{supportAddress}</a> from the address on your Taqwa Habit account and ask us to delete it. If you use a different address, include your account username or unique ID; we may still ask you to confirm ownership from the registered email.</p>
        </section>

        <section id="deleted" className="panel glass deletion-section">
          <p className="deletion-kicker">Scope</p>
          <h2>What is deleted</h2>
          <p>Deletion removes the account record and every row that belongs to it, in a single transaction. If anything fails, nothing is deleted and you can try again.</p>
          <ul className="deletion-facts">
            {facts.removed.map(item => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
          </ul>
        </section>

        <section id="retained" className="panel glass deletion-section">
          <p className="deletion-kicker">Honest exceptions</p>
          <h2>What is kept, and why</h2>
          <p>We do not keep your account data “just in case”. A few records legitimately outlive an account:</p>
          <ul className="deletion-facts" data-tone="retained">
            {facts.retained.map(item => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
          </ul>
        </section>

        <section id="device" className="panel glass deletion-section">
          <p className="deletion-kicker">Your phone</p>
          <h2>Data stored on your device</h2>
          <p>Deleting from a browser cannot reach your phone, so some copies remain until you clear them:</p>
          <ul className="deletion-facts" data-tone="device">
            {facts.onDevice.map(item => <li key={item}><span>{item}</span></li>)}
          </ul>
          <p>Deleting inside the app removes all of these automatically. Otherwise, sign out of the app and use the local “Reset” options in Settings, or uninstall the app.</p>
        </section>

        <section id="timeline" className="panel glass deletion-section">
          <p className="deletion-kicker">Timeline</p>
          <h2>How long it takes</h2>
          <dl className="deletion-timeline">
            {facts.timelines.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
          </dl>
          <p>Requests submitted from this page are reviewed by our support team and completed within 7 days of confirming ownership. If we need more information we will email the account address you gave us. Nothing is deleted until ownership is confirmed.</p>
        </section>

        <section id="help" className="panel glass deletion-section">
          <p className="deletion-kicker">Contact</p>
          <h2>Need help, or want only part of your data removed?</h2>
          <p>You can ask for a copy of your data, correct something, or delete specific records without closing the account. Write to <a href={'mailto:' + support}>{support}</a> from the account’s email address; support may ask you to confirm ownership before acting.</p>
          <p>Never send your password or session tokens by email.</p>
          <div className="actions deletion-actions">
            <a className="button primary" href={'mailto:' + support + '?subject=' + encodeURIComponent(app.name + ' account deletion')}>Email support <ArrowUpRight size={17} aria-hidden="true" /></a>
            <Link className="button glass" href={'/apps/' + app.id + '/privacy-policy'}>Privacy policy</Link>
            <Link className="button glass" href={'/apps/' + app.id + '/terms'}>Terms</Link>
          </div>
          <LegalLinks app={app} />
        </section>
      </div>
    </div>
  </div>;
}
