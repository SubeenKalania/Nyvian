const NODES: [number, number, number][] = [
  [615, 148, 42], [705, 132, 31], [707, 320, 31], [168, 330, 31], [263, 500, 31], [164, 568, 30],
];
const LINES = [
  'M615 148V485', 'M615 175L690 285', 'M705 132V280', 'M707 365V505',
  'M168 370L162 568', 'M185 372L250 462', 'M258 462V290', 'M164 568L263 500',
];
const CHANNEL = 'M225 178L335 305Q352 322 380 324L450 326Q480 328 500 342';

const LETTERS = ['N', 'Y', 'V', 'I', 'A', 'N'];

/** The Nyvian mark and wordmark. The circuit nodes pulse, a spark runs through the N, the letters ripple. */
export default function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <a href="#home" className="brand" onClick={onNavigate} aria-label="Nyvian, back to top">
      <svg viewBox="120 90 640 550" aria-hidden="true">
        <defs>
          <linearGradient id="ng" gradientUnits="userSpaceOnUse" x1="180" y1="110" x2="680" y2="600">
            <stop offset="0" stopColor="#b9ee55" />
            <stop offset=".5" stopColor="#6cbf34" />
            <stop offset="1" stopColor="#0d5c1c" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#ng)" strokeWidth="18" strokeLinecap="round">
          {LINES.map((d) => <path key={d} d={d} />)}
        </g>
        <path
          fill="url(#ng)"
          fillRule="evenodd"
          d="M150 180C155 110 255 80 320 130L520 365C560 385 570 425 625 450C690 465 725 500 722 550C718 600 680 625 630 622C590 620 560 605 530 575L330 340C290 290 245 285 200 265C165 250 148 220 150 180ZM225 151a28 28 0 1 0 .1 0ZM616 482a34 34 0 1 0 .1 0Z"
        />
        <path d={CHANNEL} fill="none" stroke="#030504" strokeWidth="16" strokeLinecap="round" />
        <path className="spark" d={CHANNEL} fill="none" stroke="#f4ffe0" strokeWidth="12" strokeLinecap="round" pathLength={100} />
        {NODES.map(([x, y, r], i) => (
          <circle key={i} className="node" cx={x} cy={y} r={r} fill="url(#ng)" style={{ animationDelay: `${(i * 0.3).toFixed(1)}s` }} />
        ))}
      </svg>
      <span className="word" aria-hidden="true">
        {LETTERS.map((c, i) => (
          <span key={i} style={{ animationDelay: `${(i * 0.18 - 3.2).toFixed(2)}s`, color: i > 2 ? '#8cff4f' : '#f1f7f0' }}>{c}</span>
        ))}
      </span>
    </a>
  );
}
