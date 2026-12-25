import BookingButton from '@/components/BookingButton';

// Terms and rates are unchanged; only the layout separates prices, inclusions and the scope note.
const included = [
  'Domain, hosting, SSL, backups and uptime checks included',
  "If something breaks on my end (hosting, SSL or my code), I fix it free. That doesn't count against your 30 minutes.",
  "Up to 30 minutes of changes every month (text, photos, small fixes). Unused time doesn't roll over.",
  'I reply within one business day, and the same day if your site is down.',
  'New pages, redesigns and new features get their own quote. Changes past your 30 minutes are $35 an hour.',
  "The domain is always yours. Cancel any time with 30 days' notice.",
];

export default function CarePlan() {
  return (
    <section id="care" className="section">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="accent-line mb-6" />
          <h2 className="section-title mb-5">Keep it running</h2>
          <p className="section-copy">
            The care plan is optional. Websites need a home and someone to look after them, so if you&apos;d
            rather not think about it, I&apos;ll handle the domain, hosting and small updates for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12">
          <div className="space-y-5">
            <article className="card p-7">
              <h3 className="card-title">Website care</h3>
              {/* Monthly and annual side by side so they're easy to compare */}
              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div className="rounded-panel border border-studio-line bg-studio-bg/50 p-5">
                  <p className="caption">Monthly</p>
                  <p className="mt-1 text-2xl font-display font-bold text-studio-text">$30 a month</p>
                </div>
                <div className="rounded-panel border border-studio-line bg-studio-bg/50 p-5">
                  <p className="caption">Yearly</p>
                  <p className="mt-1 text-2xl font-display font-bold text-studio-text">$300 a year</p>
                  <p className="caption mt-1">If you pay for the year up front (two months free).</p>
                </div>
              </div>
            </article>

            <article className="card p-7">
              <h3 className="card-title">Booking, ordering or dashboard tools</h3>
              <p className="mt-3 text-2xl font-display font-bold text-studio-text">From $50 a month</p>
              <p className="caption mt-1">Depending on what the tool does.</p>
            </article>

            {/* Scope note only: the plan terms are unchanged */}
            <div className="rounded-panel border border-dashed border-studio-line-strong p-5">
              <p className="font-semibold text-studio-text">Custom software and apps</p>
              <p className="caption mt-1">
                These plans are for websites and individual tools. Hosting and support for larger custom systems
                are scoped separately with the project.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-studio-text mb-4">What&apos;s included</h3>
            <ul className="space-y-4">
              {included.map((item) => (
                <li key={item} className="flex gap-3 section-copy">
                  <span className="bullet" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <BookingButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
