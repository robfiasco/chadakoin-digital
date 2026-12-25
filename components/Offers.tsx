import ServiceCards from '@/components/ServiceCards';

export default function Offers() {
  return (
    <section id="services" className="section band-alt">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="accent-line mb-6" />
          <h2 className="section-title mb-5">What I build for local businesses</h2>
          <p className="section-copy">
            If your business runs on spreadsheets, paper, or tools that don&apos;t talk to each other, I can
            build a system around the way you work, or start smaller with one workflow, a dashboard or a
            modern website.
          </p>
        </div>

        <ServiceCards />

        {/* Pricing notes set apart from the cards as two short columns */}
        <div className="mt-12 grid md:grid-cols-2 gap-6 md:gap-10 pt-8 border-t border-studio-line">
          <p className="section-copy">
            Every price is a starting point, and larger systems are quoted on their own scope. Either way, you
            get a fixed quote before any work begins. Minor changes and small jobs are $35 an hour. Open to
            barter on any of these.
          </p>
          <p className="section-copy">
            Custom isn&apos;t always the answer. If a product you can already use does the job, I&apos;ll tell
            you. When a third-party tool such as a booking or payment platform is the right fit, I can connect it
            to what you have.
          </p>
        </div>
      </div>
    </section>
  );
}
