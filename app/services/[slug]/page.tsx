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
      <main id="main" className="relative px-6 pt-32 md:pt-36 pb-24">
        <article className="max-w-3xl mx-auto">
          <a href="/services" className="text-link mb-6">
            <span aria-hidden="true">&larr;</span>
            All services
          </a>
          <div className="accent-line mb-6" />
          <h1 className="section-title md:text-[2.75rem] mb-6">{service.h1}</h1>

          {/* Price summary up top so it's the first thing to scan, then repeated in context below */}
          <div className="card border-l-2 border-l-accent-teal p-6 md:p-7 mb-14">
            <p className="text-lg font-semibold text-accent-teal">{service.price}</p>
            <p className="caption mt-1">{service.timeline}</p>
            {service.supportNote && <p className="caption mt-1">{service.supportNote}</p>}
            <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
              {service.carePlan && (
                <a href="/#care" className="text-link">
                  {service.carePlan}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}
              {service.related && (
                <a href={service.related.href} className="text-link">
                  {service.related.label}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </div>
          </div>

          <div className="space-y-12">
            {service.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="card-title mb-4">{section.heading}</h2>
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

          <section className="mt-16">
            <h2 className="card-title mb-2">Frequently asked questions</h2>
            {/* Each question/answer pair stays an h3 followed by a p: the FAQ structured data mirrors this text */}
            <div className="divide-y divide-studio-line border-y border-studio-line">
              {service.faq.map((item) => (
                <div key={item.q} className="py-6">
                  <h3 className="font-display font-semibold text-studio-text text-[1.0625rem] mb-2">{item.q}</h3>
                  <p className="section-copy">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 card p-7 md:p-9">
            <h2 className="card-title mb-3">Getting started</h2>
            <p className="section-copy mb-7">
              Book a free 30-min chat and tell me what is slowing you down. I&apos;ll recommend what fits, whether
              that is something built for you or a product you can already use, and you get a fixed quote
              before any work begins.
            </p>
            <BookingButton />
            <p className="caption mt-4">{BOOKING_NOTE}</p>
            <a href="/#contact" className="text-link mt-3">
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
