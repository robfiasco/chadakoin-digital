import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/services';
import { businessJsonLd, toJsonLd } from '@/lib/schema';

// Self-hosted at build time so the page doesn't wait on a render-blocking Google Fonts stylesheet.
const outfit = Outfit({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-outfit' });

const title = 'Chadakoin Digital | Custom software for Jamestown businesses';
const description =
  'Custom software for Jamestown, NY and Chautauqua County businesses: business management systems, web and mobile apps, dashboards, automation, booking and ordering, and websites from a one-person local studio.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords:
    'Rob Fiasco, Chadakoin Digital, custom software, business software, app development, Jamestown NY, Chautauqua County, local business, dashboards, scheduling, automation, websites',
  authors: [{ name: 'Rob Fiasco' }],
  openGraph: {
    title,
    description,
    url: 'https://chadakoindigital.com',
    siteName: 'Chadakoin Digital',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Chadakoin Digital: Custom Software · Jamestown, NY' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${outfit.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-studio-text focus:text-black"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(businessJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
