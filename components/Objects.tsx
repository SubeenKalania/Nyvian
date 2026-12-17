import type { CSSProperties } from 'react';

/**
 * Decorative 3D objects built from plain CSS transforms (no WebGL, no images).
 * Each one leans towards the cursor: CursorFx writes --nx and --ny onto the [data-follow] wrapper,
 * and the .turn element reads them in globals.css.
 */

const CUBE_FACES = [
  { label: 'AI', t: 'rotateY(0deg) translateZ(90px)' },
  { label: 'Software', t: 'rotateY(90deg) translateZ(90px)' },
  { label: 'Dashboards', t: 'rotateY(180deg) translateZ(90px)' },
  { label: 'Automation', t: 'rotateY(-90deg) translateZ(90px)' },
  { label: 'MVPs', t: 'rotateX(90deg) translateZ(90px)' },
  { label: 'Prototypes', t: 'rotateX(-90deg) translateZ(90px)' },
];

export function Cube({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`obj ${className}`} style={style} data-follow aria-hidden="true">
      <div className="turn cube">
        <div className="cube-box">
          {CUBE_FACES.map((f) => (
            <div key={f.label} className="cube-face" style={{ transform: f.t }}>{f.label}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

const RINGS = [
  { size: 250, color: '#8cff4f', t: 'rotateX(70deg)', glow: 'rgba(140,255,79,.55)' },
  { size: 190, color: '#ffc86e', t: 'rotateY(70deg)', glow: 'rgba(255,200,110,.55)' },
  { size: 130, color: '#d9ffb0', t: 'rotateX(20deg) rotateY(40deg)', glow: 'rgba(217,255,176,.5)' },
];

export function Rings({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`obj ${className}`} style={style} data-follow aria-hidden="true">
      <div className="turn rings">
        {RINGS.map((r, i) => (
          <div
            key={r.size}
            className="ringline"
            style={{
              width: r.size,
              height: r.size,
              left: (320 - r.size) / 2,
              top: (300 - r.size) / 2,
              borderColor: r.color,
              transform: r.t,
              boxShadow: `0 0 26px ${r.glow}, inset 0 0 20px ${r.glow}`,
              animationDuration: `${9 + i * 4}s`,
              animationDirection: i % 2 ? 'reverse' : 'normal',
            }}
          />
        ))}
        <div className="core" />
      </div>
    </div>
  );
}

export function Pages({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const sheets = [
    { z: -50, x: 120, y: 20, c: 'rgba(255,200,110,.6)', b: '#ffc86e' },
    { z: 0, x: 80, y: 40, c: 'rgba(140,255,79,.55)', b: '#8cff4f' },
    { z: 50, x: 40, y: 60, c: 'rgba(217,255,176,.7)', b: '#d9ffb0' },
  ];
  return (
    <div className={`obj ${className}`} style={style} data-follow aria-hidden="true">
      <div className="turn pages">
        {sheets.map((s, i) => (
          <div
            key={i}
            className="paper"
            style={{
              left: s.x,
              top: s.y,
              borderColor: s.c,
              background: `linear-gradient(145deg, ${s.c.replace(/[\d.]+\)$/, '.14)')}, rgba(255,255,255,.03))`,
              transform: `translateZ(${s.z}px)`,
              boxShadow: `0 0 30px ${s.c.replace(/[\d.]+\)$/, '.25)')}`,
            }}
          >
            <b style={{ background: s.b }} />
            <s /><s style={{ width: '85%' }} /><s style={{ width: '60%' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const MERIDIANS = [0, 30, 60, 90, 120, 150];
const LATS = [-60, -30, 0, 30, 60];

/** A wireframe globe. The gold beacon sits roughly where Ottawa is (45 degrees north). */
export function Globe({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const R = 110;
  return (
    <div className={`obj ${className}`} style={style} data-follow aria-hidden="true">
      <div className="turn globe">
        <div style={{ position: 'absolute', left: 50, top: 40, width: R * 2, height: R * 2, animation: 'spin3 26s linear infinite' }}>
          {MERIDIANS.map((deg) => (
            <div
              key={deg}
              style={{
                position: 'absolute', inset: 0, borderRadius: '50%', border: '1.5px solid rgba(140,255,79,.55)',
                transform: `rotateY(${deg}deg)`, boxShadow: '0 0 14px rgba(140,255,79,.15)',
              }}
            />
          ))}
          {LATS.map((lat) => {
            const y = Math.sin((lat * Math.PI) / 180) * R;
            const d = Math.cos((lat * Math.PI) / 180) * R * 2;
            return (
              <div
                key={lat}
                style={{
                  position: 'absolute', left: R - d / 2, top: R - d / 2, width: d, height: d, borderRadius: '50%',
                  border: `1.5px solid ${lat === 0 ? 'rgba(255,200,110,.7)' : 'rgba(140,255,79,.4)'}`,
                  transform: `translateY(${y}px) rotateX(90deg)`,
                }}
              />
            );
          })}
          <div
            style={{
              position: 'absolute', left: R - 7, top: R - 7, width: 14, height: 14, borderRadius: '50%', background: '#ffc86e',
              transform: `rotateY(-75deg) rotateX(45deg) translateZ(${R}px)`, animation: 'ping 1.8s ease-out infinite',
            }}
          />
        </div>
      </div>
    </div>
  );
}
