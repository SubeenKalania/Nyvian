'use client';

import { useEffect, useRef } from 'react';

type Point = { x: number; y: number; t: number };
type Spark = { x: number; y: number; vx: number; vy: number; t: number; color: string };
type Ripple = { x: number; y: number; t: number };

const TRAIL_MS = 550;
const SPARK_MS = 700;
const RIPPLE_MS = 800;

/**
 * Everything that follows the pointer, in one place and outside React's render loop:
 * - a dotted spotlight (CSS variables on one fixed layer)
 * - a glowing ribbon trail and click sparks (one canvas)
 * - the 3D tilt of the hero and the decorative objects (CSS variables on [data-follow] elements)
 * Nothing here re-renders the page, so it stays smooth.
 */
export default function CursorFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const halo = haloRef.current;
    if (!canvas || !halo) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const trail: Point[] = [];
    const sparks: Spark[] = [];
    const ripples: Ripple[] = [];
    let draw = 0;
    let follow = 0;
    let pending = { x: 0, y: 0 };

    const frame = (now: number) => {
      draw = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';

      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        const k = 1 - (now - b.t) / TRAIL_MS;
        ctx.shadowBlur = 14;
        ctx.shadowColor = `rgba(140,255,79,${k})`;
        ctx.strokeStyle = `rgba(140,255,79,${k})`;
        ctx.lineWidth = 1.5 + 3 * k;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(232,255,214,${k})`;
        ctx.lineWidth = 0.8 + 1.4 * k;
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const age = now - s.t;
        if (age > SPARK_MS) { sparks.splice(i, 1); continue; }
        const e = 1 - Math.pow(1 - age / SPARK_MS, 3);
        const k = 1 - age / SPARK_MS;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = k;
        ctx.beginPath();
        ctx.arc(s.x + s.vx * e, s.y + s.vy * e, 3 * (0.3 + 0.7 * k), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const age = now - r.t;
        if (age > RIPPLE_MS) { ripples.splice(i, 1); continue; }
        const k = age / RIPPLE_MS;
        ctx.strokeStyle = `rgba(140,255,79,${0.9 * (1 - k)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 22 * (0.2 + 3.2 * k), 0, Math.PI * 2);
        ctx.stroke();
      }

      if (trail.length || sparks.length || ripples.length) draw = requestAnimationFrame(frame);
    };
    const kick = () => { if (!draw) draw = requestAnimationFrame(frame); };

    const applyFollow = () => {
      follow = 0;
      const nx = Math.max(-0.5, Math.min(0.5, pending.x / (window.innerWidth || 1) - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, pending.y / (window.innerHeight || 1) - 0.5));
      halo.style.setProperty('--mx', `${pending.x}px`);
      halo.style.setProperty('--my', `${pending.y}px`);
      document.querySelectorAll<HTMLElement>('[data-follow]').forEach((el) => {
        el.style.setProperty('--nx', nx.toFixed(3));
        el.style.setProperty('--ny', ny.toFixed(3));
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      pending = { x: e.clientX, y: e.clientY };
      if (!follow) follow = requestAnimationFrame(applyFollow);
      kick();
    };
    const onDown = (e: PointerEvent) => {
      const now = performance.now();
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8;
        const far = i % 2 ? 90 : 55;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(angle) * far, vy: Math.sin(angle) * far, t: now, color: i % 4 === 0 ? '#ffc86e' : '#8cff4f' });
      }
      ripples.push({ x: e.clientX, y: e.clientY, t: now });
      kick();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      cancelAnimationFrame(draw);
      cancelAnimationFrame(follow);
    };
  }, []);

  return (
    <>
      <div ref={haloRef} className="halo" aria-hidden="true" />
      <canvas ref={canvasRef} className="fx-canvas" aria-hidden="true" />
    </>
  );
}
