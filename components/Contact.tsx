'use client';

import { useState, type FormEvent } from 'react';
import { Globe } from './Objects';
import { CONTACT_EMAIL, SOCIAL, TOPICS } from '@/lib/content';

type Status = 'idle' | 'sending' | 'sent' | 'fallback' | 'error';

function buildMessage(name: string, email: string, topic: string, message: string) {
  return `Hi Nyvian,\n\n${message}\n\nTopic: ${topic}\nFrom: ${name} (${email})`;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [draft, setDraft] = useState('');
  const [firstName, setFirstName] = useState('');
  const [copied, setCopied] = useState(false);
  const [problem, setProblem] = useState('');

  const mailto = (text: string) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New project: ${topic}`)}&body=${encodeURIComponent(text)}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const company = String(data.get('company') || '');
    setFirstName(name.split(' ')[0] || 'there');
    setDraft(buildMessage(name, email, topic, message));
    setProblem('');
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message, company }),
      });
      if (res.ok) return setStatus('sent');
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503 || body.error === 'not_configured') return setStatus('fallback');
      if (res.status === 429) setProblem('Too many messages from this device. Please try again in a few minutes.');
      else if (res.status === 400) setProblem('Please check your name, email and message, then try again.');
      else setProblem('Something went wrong on our side.');
      setStatus('error');
    } catch {
      setStatus('fallback');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the text is still selectable in the box */
    }
  };

  const showForm = status === 'idle' || status === 'sending' || status === 'error';

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-left">
          <p className="eyebrow green" style={{ marginBottom: 14 }}>Contact</p>
          <h2 id="contact-title" className="title">
            Let&apos;s build something <span className="grad">smart.</span>
          </h2>
          <p className="lede">Tell us about the work that eats your week. We reply within 24 hours.</p>
          <div className="detail"><span>Email</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
          <div className="detail"><span>Based in</span><span>Ottawa, Canada</span></div>
          <div className="detail"><span>Response</span><span>Within 24 hours</span></div>
          <Globe className="inflow" style={{ marginTop: 28, marginLeft: 0 }} />
          <div className="social">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </div>
        </div>

        <div className="card form-card">
          {showForm && (
            <form onSubmit={onSubmit} noValidate={false}>
              <label className="field">
                Your name
                <input name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Ada Lovelace" />
              </label>
              <label className="field">
                Email
                <input name="email" type="email" autoComplete="email" required maxLength={200} placeholder="you@company.com" />
              </label>
              <div className="field" role="group" aria-label="What do you need">
                What do you need?
                <div className="chips">
                  {TOPICS.map((t) => (
                    <button key={t} type="button" className="pill quiet" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <label className="field">
                Message
                <textarea name="message" required minLength={10} maxLength={4000} placeholder="A few lines about what you want to build or fix." />
              </label>
              <div className="hp" aria-hidden="true">
                <label>Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label>
              </div>
              {status === 'error' && <p className="error" role="alert">{problem}</p>}
              <div>
                <button type="submit" className="cta" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </div>
              <p className="fineprint">We only use your details to reply to this message.</p>
            </form>
          )}

          {status === 'sent' && (
            <div className="done" role="status">
              <h3>Thanks {firstName}, your message is on its way.</h3>
              <p>We will reply from {CONTACT_EMAIL} within 24 hours.</p>
              <div className="actions">
                <button type="button" className="pill" onClick={() => setStatus('idle')}>Send another</button>
              </div>
            </div>
          )}

          {status === 'fallback' && (
            <div className="done" role="status">
              <h3>Almost there, {firstName}.</h3>
              <p>We could not send this from the page, so your email app is the quickest route. Your message is ready below.</p>
              <label className="sr-only" htmlFor="draft">Your message</label>
              <textarea id="draft" value={draft} onChange={(e) => setDraft(e.target.value)} rows={8} />
              <div className="actions">
                <a className="cta" href={mailto(draft)}>Open email draft</a>
                <button type="button" className="pill" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button>
                <button type="button" className="pill quiet" onClick={() => setStatus('idle')}>Back</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
