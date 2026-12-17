import TiltCard from './TiltCard';
import { Cube } from './Objects';
import { SERVICES } from '@/lib/content';

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <Cube style={{ right: 'var(--pad)', top: 90 }} />
      <p className="eyebrow green">Services</p>
      <h2 id="services-title" className="title" style={{ marginTop: 14 }}>
        Everything you need to <span className="grad">work smarter.</span>
      </h2>
      <div className="zigs">
        <div className="spine" aria-hidden="true" />
        {SERVICES.map((s, i) => (
          <div key={s.n} className={`zig ${i % 2 ? 'right' : 'left'}`}>
            <span className="dot" aria-hidden="true" />
            <TiltCard>
              <span className={`num${i % 2 ? ' gold' : ''}`} aria-hidden="true">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
