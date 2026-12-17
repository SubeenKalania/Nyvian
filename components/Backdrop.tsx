const BLOBS = [
  { left: '42%', top: '-60px', w: 260, h: 640, c: 'rgba(60,255,110,.32)', d: 0 },
  { left: '80%', top: '20px', w: 240, h: 560, c: 'rgba(255,200,110,.19)', d: -7 },
  { left: '3%', top: '28%', w: 220, h: 600, c: 'rgba(140,255,79,.15)', d: -3 },
  { left: '76%', top: '52%', w: 220, h: 600, c: 'rgba(60,255,110,.18)', d: -5 },
  { left: '8%', top: '78%', w: 220, h: 600, c: 'rgba(255,200,110,.13)', d: -9 },
];

/** Fixed pattern, so the server and the browser always agree. */
const MOTES = Array.from({ length: 90 }, (_, i) => ({
  left: ((i * 173 + 31) % 1280) / 12.8,
  top: 6 + ((i * 97) % 94),
  size: 2 + (i % 3),
  color: i % 6 === 0 ? '#ffc86e' : '#8cff4f',
  dur: 7 + (i % 8),
  delay: -(i * 0.83),
}));

/** Aurora light, drifting fireflies and the grid floor. Pure CSS, no scripts. */
export default function Backdrop() {
  return (
    <>
      <div className="backdrop" aria-hidden="true">
        {BLOBS.map((b, i) => (
          <div
            key={i}
            className="au"
            style={{ left: b.left, top: b.top, width: b.w, height: b.h, background: b.c, animationDelay: `${b.d}s` }}
          />
        ))}
        {MOTES.map((m, i) => (
          <span
            key={i}
            className="mote"
            style={{
              left: `${m.left.toFixed(2)}%`,
              top: `${m.top}%`,
              width: m.size,
              height: m.size,
              background: m.color,
              boxShadow: `0 0 10px 2px ${m.color}`,
              animationDuration: `${m.dur}s`,
              animationDelay: `${m.delay.toFixed(2)}s`,
            }}
          />
        ))}
      </div>
      <div className="floor" aria-hidden="true" />
    </>
  );
}
