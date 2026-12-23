import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookingButton from '@/components/BookingButton';
import { BOOKING_NOTE } from '@/lib/contact';
import { SERVICES, SITE_URL } from '@/lib/services';

const title = 'Services for Jamestown Businesses | Chadakoin Digital';
const description =
  'Custom business software, web and mobile apps, dashboards, automation, booking and ordering, and websites for Jamestown, NY businesses. Fixed quotes before any work begins.';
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
          <p className="section-copy max-w-3xl mb-12">
            If your business runs on spreadsheets, paper, or tools that don&apos;t talk to each other, I can
            build a system around the way you work, or start smaller with one workflow, a dashboard or a
            modern website.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {SERVICES.map((service) => (
              <article key={service.slug} className="glass p-7 card-hover rounded-2xl border border-white/10 flex flex-col">
                <h2 className="text-xl md:text-2xl font-display font-bold text-studio-text mb-3">
                  <a href={`/services/${service.slug}`} className="hover:text-accent-teal transition-colors">
                    {service.cardTitle}
                  </a>
                </h2>
                <p className="text-studio-muted leading-relaxed mb-6">{service.summary}</p>
                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-accent-teal font-semibold">{service.price}</p>
                  <p className="text-sm text-studio-muted mt-1">{service.timeline}</p>
                  <a
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 min-h-[44px] mt-2 text-accent-blue hover:text-accent-teal transition-colors"
                  >
                    {service.h1}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="section-copy max-w-4xl mb-10">
            Every price is a starting point, and larger systems are quoted on their own scope. Either way, you
            get a fixed quote before any work begins. Minor changes and small jobs are $35 an hour. Open to
            barter on any of these.
          </p>

          <BookingButton />
          <p className="text-sm text-studio-muted mt-4">{BOOKING_NOTE}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
