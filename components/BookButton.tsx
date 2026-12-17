'use client';

import type { PointerEvent } from 'react';

/** The main call to action: leans towards the pointer and a colour wash spreads from where it enters. */
export default function BookButton({ href, children }: { href: string; children: string }) {
  const pull = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--px', `${x}px`);
    el.style.setProperty('--py', `${y}px`);
    el.style.setProperty('--tx', `${(x - r.width / 2) * 0.12}px`);
    el.style.setProperty('--ty', `${(y - r.height / 2) * 0.25}px`);
  };
  const letGo = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--tx', '0px');
    e.currentTarget.style.setProperty('--ty', '0px');
  };
  return (
    <a className="cta book" href={href} onPointerMove={pull} onPointerLeave={letGo}>
      {children}
      <span className="ring" aria-hidden="true" />
    </a>
  );
}
