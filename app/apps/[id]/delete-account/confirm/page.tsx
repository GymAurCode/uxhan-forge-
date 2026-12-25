import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Breadcrumbs, StructuredData, apps, domain, pageJsonLd, pageMetadata, support } from '@shared';

import ConfirmClient from './confirm-client';

// /apps/taqwa-habit/delete-account/confirm?token=…
//
// This page handles secure deletion links that support sends to an account's
// email when needed. Everything that reads the token
// happens in the browser (see components/deletion-confirm.tsx): the token is
// posted to our own route handler and never rendered into the HTML, logged, or
// stored server-side. Keeping it out of the HTML is why the confirmation UI is a
// client-only component — see confirm-client.tsx.

const app = apps.find(item => item.id === 'taqwa-habit')!;
const path = '/apps/taqwa-habit/delete-account/confirm';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Confirm account deletion — Taqwa Habit',
    description: 'Confirm or cancel a Taqwa Habit account deletion request using a secure link from our support team.',
    path,
    product: app,
  }),
  // Confirmation pages must never be indexed.
  robots: { index: false, follow: false },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: 'taqwa-habit' }];
}

export default function Page() {
  if (app.id !== 'taqwa-habit') notFound();
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Apps', href: '/apps' },
    { name: app.name, href: '/apps/' + app.id },
    { name: 'Delete account', href: '/apps/' + app.id + '/delete-account' },
    { name: 'Confirm', href: path },
  ];
  const structured = [pageJsonLd({
    type: 'WebPage',
    id: domain + path + '#page',
    url: domain + path,
    name: 'Confirm account deletion',
    description: 'Confirm or cancel a Taqwa Habit account deletion request.',
    breadcrumbs: breadcrumbs.map(({ name, href }) => ({ name, item: domain + href })),
  })];

  return <div className="wrap inner deletion-page deletion-page-confirm">
    <Breadcrumbs items={breadcrumbs} />
    <StructuredData data={structured} />
    <header className="intro">
      <p className="eyebrow">Secure link</p>
      <h1>Confirm account deletion</h1>
      <p className="lead">Confirming is what proves the request came from the owner of the account. Until then, nothing is deleted.</p>
    </header>
    <ConfirmClient />
    <p className="deletion-form-muted deletion-support">Questions before you decide? Write to <a href={'mailto:' + support}>{support}</a>. Ignoring this page changes nothing.</p>
  </div>;
}
