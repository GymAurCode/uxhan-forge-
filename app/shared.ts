// Shared, PRERENDER-SAFE pieces for the product routes under app/apps/[id].
//
// Why this file lives in two places: this project's TypeScript program cannot
// resolve relative imports from files nested inside `app/apps/[id]/<segment>/…`
// (see app/shared.ts for the details). The `@shared` alias in tsconfig.json
// points here, so these routes use `@shared` and never climb out of `app/apps`.
// Keep this list prerender-safe: server pages in this folder are statically
// rendered, so it must not pull in client-only modules.

// — site metadata & legal copy —
export { domain, contact, support, play, apps } from '../data/site';
export type { Product, Release } from '../data/site';
export { legalPages, legalFacts } from '../data/legal';
export type { LegalPage, LegalSection, DeletionFacts } from '../data/legal';

// — presentational pieces (all marked 'use client' where needed) —
export { Heading, Status, ProductGrid, Releases, StoreLink } from '../components/content';
export { LegalContent, LegalLinks } from '../components/legal';
export { Breadcrumbs, StructuredData, pageJsonLd, pageMetadata } from '../components/seo';

// — account deletion UI —
export { DeletionConfirm } from '../components/deletion-confirm';
export { DeletionRequestForm } from '../components/deletion-form';
export { DeletionIndex } from '../components/deletion-index';
export { ScrubQueryParam } from '../components/scrub-query-param';

// — public support address (no secrets, safe to ship to the browser) —
export { supportEmail as supportAddress } from '../lib/deletion';
