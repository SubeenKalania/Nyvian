'use client';

import { useEffect, useRef, useState, type MouseEvent, type FocusEvent } from 'react';
import Brand from './Brand';
import { NAV } from '@/lib/content';

const SECTIONS = ['services', 'about', 'blogs', 'contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('home');
  const barRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  // Which section is on screen, and how far down the page we are.
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current?.style.setProperty('--p', String(total > 0 ? Math.min(1, window.scrollY / total) : 0));
      let sec = 'home';
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) sec = id;
      }
      setCurrent((old) => (old === sec ? old : sec));
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Escape closes the phone menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const slide = (e: MouseEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) => {
    const link = e.currentTarget;
    const rail = railRef.current;
    if (!rail) return;
    rail.style.setProperty('--bx', `${link.offsetLeft}px`);
    rail.style.setProperty('--bw', `${link.offsetWidth}px`);
    rail.style.setProperty('--bo', '1');
  };
  const unslide = () => railRef.current?.style.setProperty('--bo', '0');

  return (
    <header ref={barRef} className="site-header">
      <Brand onNavigate={() => setOpen(false)} />
      <button
        type="button"
        className="burger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mainnav"
        onClick={() => setOpen((v) => !v)}
      >
        <i /><i /><i />
      </button>
      <nav id="mainnav" className={`mainnav${open ? ' open' : ''}`} aria-label="Main" onClick={() => setOpen(false)}>
        <div className="rail" ref={railRef} onMouseLeave={unslide}>
          <span className="blob" aria-hidden="true" />
          {NAV.map((item) => (
            <a
              key={item.id}
              className="nl"
              href={`#${item.id}`}
              aria-current={current === item.id ? 'true' : undefined}
              onMouseEnter={slide}
              onFocus={slide}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="start">Start a project</a>
      </nav>
      <span className="progress" aria-hidden="true" />
    </header>
  );
}
