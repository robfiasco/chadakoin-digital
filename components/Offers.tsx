import { SERVICES } from '@/lib/services';

export default function Offers() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="accent-line mb-6" />
        <h2 className="section-title mb-6">What I build for local businesses</h2>
        <p className="section-copy max-w-3xl mb-12">
          If your business runs on spreadsheets, paper, or tools that don&apos;t talk to each other, I can
          build a system around the way you work, or start smaller with one workflow, a dashboard or a
          modern website.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {SERVICES.map((offer) => (
            <article key={offer.slug} className="glass p-7 card-hover rounded-2xl border border-white/10 flex flex-col">
              <h3 className="text-xl md:text-2xl font-display font-bold text-studio-text mb-3">{offer.cardTitle}</h3>
              <p className="text-studio-muted leading-relaxed mb-6">{offer.summary}</p>
              <div className="mt-auto pt-4 border-t border-white/10">
                <p className="text-accent-teal font-semibold">{offer.price}</p>
                <p className="text-sm text-studio-muted mt-1">{offer.timeline}</p>
                <a
                  href={`/services/${offer.slug}`}
                  className="inline-flex items-center gap-2 min-h-[44px] mt-2 text-accent-blue hover:text-accent-teal transition-colors"
                >
                  {offer.linkLabel}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="section-copy max-w-4xl mb-4">
          Every price is a starting point, and larger systems are quoted on their own scope. Either way, you
          get a fixed quote before any work begins. Minor changes and small jobs are $35 an hour. Open to
          barter on any of these.
        </p>
        <p className="section-copy max-w-4xl">
          Custom isn&apos;t always the answer. If a product you can already use does the job, I&apos;ll tell
          you. When a third-party tool such as a booking or payment platform is the right fit, I can connect it
          to what you have.
        </p>
      </div>
    </section>
  );
}
