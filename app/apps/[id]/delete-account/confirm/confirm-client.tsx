'use client';

import { Suspense } from 'react';

import { DeletionConfirm, ScrubQueryParam, legalFacts, support } from '@shared';

// Privacy requirement for the emailed one-time link: `?token=…` must not end up
// in the HTML. Next streams a static page's search params in its inline flight
// payload, so this whole block is client-only behind a Suspense boundary (the
// server renders nothing that depends on the URL) and the token is scrubbed from
// the visible URL as soon as we are live — see components/scrub-query-param.tsx.

const facts = legalFacts['taqwa-habit'].deletionFacts!;

export default function ConfirmClient() {
  return <>
    <ScrubQueryParam name="token" />
    <div className="deletion-confirm-wrap">
      <Suspense fallback={<div className="panel glass deletion-form" role="status"><p className="deletion-form-muted">Checking this link…</p></div>}>
        <DeletionConfirm />
      </Suspense>
      <aside className="panel glass deletion-aside">
        <h2>What happens next</h2>
        <dl className="deletion-timeline">
          {facts.timelines.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
        </dl>
        <p>Questions before you decide? Write to <a href={'mailto:' + support}>{support}</a>. Ignoring this page changes nothing.</p>
      </aside>
    </div>
  </>;
}
