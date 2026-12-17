'use client';

import type { PointerEvent, ReactNode } from 'react';

type Props = {
  className?: string;
  href?: string;
  external?: boolean;
  children: ReactNode;
};

/** A glass card that leans towards the mouse, with a light that follows it. Mouse only: touch is left alone. */
export default function TiltCard({ className = '', href, external, children }: Props) {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--px', `${x * 100}%`);
    el.style.setProperty('--py', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };
  const cls = `card fx ${className}`.trim();
  if (href) {
    return (
      <a
        className={cls}
        href={href}
        onPointerMove={move}
        onPointerLeave={leave}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <div className={cls} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
