import TiltCard from './TiltCard';
import { Rings } from './Objects';
import { PILLARS } from '@/lib/content';

export default function About() {
  const left = [PILLARS[0], PILLARS[2]];
  const right = [PILLARS[1], PILLARS[3]];
  const pillar = (p: (typeof PILLARS)[number]) => (
    <TiltCard key={p.n}>
      <span className="eyebrow">{p.n}</span>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
    </TiltCard>
  );
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="about-head">
        <p className="eyebrow green">About</p>
        <h2 id="about-title" className="title" style={{ marginTop: 14 }}>
          Software that <span className="grad">earns its place.</span>
        </h2>
        <p className="lede">
          Nyvian is an AI software studio in Ottawa. We build custom software, AI systems and automation tools that
          take repeated work off your plate and give you a clearer view of your business.
        </p>
      </div>
      <div className="about-row">
        <div className="about-col l">{left.map(pillar)}</div>
        <Rings className="inflow" />
        <div className="about-col">{right.map(pillar)}</div>
      </div>
    </section>
  );
}
