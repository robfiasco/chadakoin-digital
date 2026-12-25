import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookingButton from '@/components/BookingButton';
import { BOOKING_NOTE } from '@/lib/contact';
import ServiceCards from '@/components/ServiceCards';
import { SITE_URL } from '@/lib/services';

const title = 'Services for Jamestown Businesses | Chadakoin Digital';
const description =
  'Custom business software, web and mobile apps, dashboards, automation, booking and websites for Jamestown, NY businesses. Fixed quotes before work begins.';
const url = `${SITE_URL}/services`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  // openGraph replaces the layout's object wholesale, so the image has to be repeated here.
  openGraph: {
    title,
    description,
    url,
    siteName: 'Chadakoin Digital',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Chadakoin Digital' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main id="main" className="relative px-6 pt-36 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="accent-line mb-6" />
          <h1 className="section-title mb-6">Services for Jamestown businesses</h1>
          <p className="section-copy max-w-copy mb-12">
            If your business runs on spreadsheets, paper, or tools that don&apos;t talk to each other, I can
            build a system around the way you work, or start smaller with one workflow, a dashboard or a
            modern website.
          </p>

          <ServiceCards titleAs="h2" />

          <p className="section-copy max-w-copy mt-12 mb-10 pt-8 border-t border-studio-line">
            Every price is a starting point, and larger systems are quoted on their own scope. Either way, you
            get a fixed quote before any work begins. Minor changes and small jobs are $35 an hour. Open to
            barter on any of these.
          </p>

          <BookingButton />
          <p className="caption mt-4">{BOOKING_NOTE}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
