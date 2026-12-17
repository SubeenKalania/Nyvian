import TiltCard from './TiltCard';
import { Pages } from './Objects';
import { POSTS } from '@/lib/content';

const BLOG = 'https://nyvian.com';

export default function Blogs() {
  const [first, ...rest] = POSTS;
  return (
    <section id="blogs" className="section" aria-labelledby="blogs-title">
      <Pages style={{ right: 'var(--pad)', top: 80 }} />
      <p className="eyebrow green">Blogs</p>
      <h2 id="blogs-title" className="title" style={{ marginTop: 14 }}>
        Ideas for <span className="grad">smarter operations.</span>
      </h2>
      <div className="blog-grid">
        <TiltCard className="feature" href={`${BLOG}/${first.slug}/`} external>
          <span className="eyebrow">{first.tag}</span>
          <h3>{first.title}</h3>
          <p>{first.excerpt}</p>
          <span className="read">Read the article</span>
        </TiltCard>
        <div className="postlist">
          {rest.map((p, i) => (
            <a key={p.slug} className="line" href={`${BLOG}/${p.slug}/`} target="_blank" rel="noopener noreferrer">
              <span className="no">{String(i + 2).padStart(2, '0')}</span>
              <span>
                <span className="tag">{p.tag}</span>
                <span className="name">{p.title}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
