import { CONTACT_EMAIL } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Nyvian. Where businesses get smarter.</p>
      <p style={{ marginTop: 8 }}>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · Ottawa, Canada
      </p>
    </footer>
  );
}
