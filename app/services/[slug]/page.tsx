import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookingButton from '@/components/BookingButton';
import { BOOKING_NOTE } from '@/lib/contact';
import { SERVICES, SITE_URL, getService } from '@/lib/services';
import { faqJsonLd, serviceJsonLd, toJsonLd } from '@/lib/schema';

// Only the known services exist; anything else is a 404 instead of a runtime render.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    // openGraph replaces the layout's object wholesale, so the image has to be repeated here.
    openGraph: {
      title: service.title,
      description: service.description,
      url,
      siteName: 'Chadakoin Digital',
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Chadakoin Digital' }],
    },
    twitter: { card: 'summary_large_image', title: service.title, description: service.description, images: ['/og-image.png'] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(serviceJsonLd(service)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd(service)) }} />
      <Navigation />
      <main id="main" className="relative px-6 pt-36 pb-24">
        <article className="max-w-3xl mx-auto">
          <a
            href="/services"
            className="inline-flex items-center gap-2 min-h-[44px] mb-6 text-accent-blue hover:text-accent-teal transition-colors"
          >
            <span aria-hidden="true">&larr;</span>
            All services
          </a>
          <div className="accent-line mb-6" />
          <h1 className="section-title mb-8">{service.h1}</h1>

          <div className="space-y-10">
            {service.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl md:text-2xl font-display font-bold text-studio-text mb-3">{section.heading}</h2>
                <div className="space-y-5">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="section-copy">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="glass mt-10 p-7 rounded-2xl border border-white/10">
            <p className="text-accent-teal font-semibold">{service.price}</p>
            <p className="text-sm text-studio-muted mt-1">{service.timeline}</p>
            {service.supportNote && <p className="text-sm text-studio-muted mt-1">{service.supportNote}</p>}
            {service.carePlan && (
              <a
                href="/#care"
                className="inline-flex items-center gap-2 min-h-[44px] mt-2 text-accent-blue hover:text-accent-teal transition-colors"
              >
                {service.carePlan}
                <span aria-hidden="true">&rarr;</span>
              </a>
            )}
            {service.related && (
              <a
                href={service.related.href}
                className="flex items-center gap-2 min-h-[44px] text-accent-blue hover:text-accent-teal transition-colors"
              >
                {service.related.label}
                <span aria-hidden="true">&rarr;</span>
              </a>
            )}
          </div>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-display font-bold text-studio-text mb-6">Frequently asked questions</h2>
            <div className="space-y-6">
              {service.faq.map((item) => (
                <div key={item.q}>
                  <h3 className="font-display font-semibold text-studio-text mb-1">{item.q}</h3>
                  <p className="section-copy">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-display font-bold text-studio-text mb-3">Getting started</h2>
            <p className="section-copy mb-6">
              Book a free 30-min chat and tell me what is slowing you down. I&apos;ll recommend what fits, whether
              that is something built for you or a product you can already use, and you get a fixed quote
              before any work begins.
            </p>
            <BookingButton />
            <p className="text-sm text-studio-muted mt-4">{BOOKING_NOTE}</p>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 min-h-[44px] mt-4 text-accent-blue hover:text-accent-teal transition-colors"
            >
              Or reach me directly
              <span aria-hidden="true">&rarr;</span>
            </a>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
