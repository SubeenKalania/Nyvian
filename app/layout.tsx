import type { Metadata, Viewport } from 'next';
import '@fontsource/sora/300.css';
import '@fontsource/sora/400.css';
import '@fontsource/sora/600.css';
import '@fontsource/sora/800.css';
import './globals.css';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://nyvian.com';
const TITLE = 'Nyvian | Smart AI solutions for everyday business tasks';
const DESCRIPTION =
  'Nyvian builds custom software, AI systems and automation tools for businesses. Based in Ottawa, Canada.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE, siteName: 'Nyvian', type: 'website', locale: 'en_CA' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#030504',
  width: 'device-width',
  initialScale: 1,
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nyvian',
  url: SITE,
  email: 'contact@nyvian.com',
  description: DESCRIPTION,
  address: { '@type': 'PostalAddress', addressLocality: 'Ottawa', addressCountry: 'CA' },
  sameAs: [
    'https://www.linkedin.com/company/nyvian',
    'https://www.instagram.com/nyvianlabs',
    'https://www.youtube.com/@NyvianLabs',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </body>
    </html>
  );
}
