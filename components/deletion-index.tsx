'use client';

import { useEffect, useState } from 'react';

// Sticky in-page navigation for the long deletion page. Uses plain anchors so it
// works with no JavaScript; the client part only highlights the section that is
// currently in view.
export function DeletionIndex({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const sections = items
      .map(item => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0 },
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return <nav className="deletion-index glass" aria-label="On this page">
    <span className="deletion-index-label">On this page</span>
    <ol>
      {items.map(item => <li key={item.id}>
        <a href={'#' + item.id} aria-current={active === item.id ? 'true' : undefined}>{item.label}</a>
      </li>)}
    </ol>
  </nav>;
}
