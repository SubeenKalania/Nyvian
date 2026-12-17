'use client';

import { useState } from 'react';
import BookButton from './BookButton';
import { HERO_VIEWS, STACK } from '@/lib/content';

const BARS = [36, 55, 47, 72, 64, 86, 100];

export default function Hero() {
  const [on, setOn] = useState(0);
  const view = HERO_VIEWS[on];

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-row">
        <div className="hero-copy">
          <h1 id="hero-title">
            Where businesses<br />
            <span className="grad">get smarter.</span>
          </h1>
          <p>Custom software, AI systems and automation, built around how your business actually works.</p>
          <BookButton href="#contact">Book a consultation</BookButton>
        </div>

        <div className="stage" aria-live="polite">
          <div className="tilt" data-follow>
            <div className="g main">
              <div className="view" key={on}>
                <div className="k eyebrow">{view.kicker}</div>
                <div className="t">{view.title}</div>
                {view.rows ? (
                  <div className="rows">
                    {view.rows.map((text, i) => (
                      <div className="row-item" key={text} style={{ animationDelay: `${0.15 + i * 0.18}s` }}>
                        <i />
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="chart" aria-hidden="true">
                    {BARS.map((h, i) => (
                      <div
                        key={i}
                        className={`cbar${i === BARS.length - 1 ? ' gold' : ''}`}
                        style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="g note">
              <div className="k eyebrow">{view.noteTop}</div>
              <div style={{ marginTop: 8, fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{view.noteText}</div>
            </div>
            <div className="g stack">
              <div className="k eyebrow green">Built with</div>
              <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.6 }}>{STACK}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="pills" role="group" aria-label="Choose a service to preview">
        {HERO_VIEWS.map((v, i) => (
          <button key={v.pill} type="button" className="pill" aria-pressed={i === on} onClick={() => setOn(i)}>
            {v.pill}
          </button>
        ))}
      </div>
      <div className="fine">Illustrative screens</div>
    </section>
  );
}
