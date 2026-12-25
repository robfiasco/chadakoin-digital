// Featured case study. Golden Spike Goods is Rob's own resale business, not a software product.
// Only the supplied demo-data screenshot is published: no real figures, records, app URL or logins.
const workflow = [
  'Item intake, triage, product research, inventory and listing preparation',
  'Sales, expenses, shipping and fee tracking',
  'Profitability reporting and reconciliation checks',
  'Consignment splits, payout tracking and statements',
  'Earnings projections and annual financial summaries and exports',
  'An operational dashboard with inventory status at a glance',
];

const IMAGE = '/images/projects/golden-spike-goods-demo';

export default function GoldenSpikeGoods() {
  return (
    <section id="golden-spike-goods" className="section">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          {/* The eyebrow names the business so the heading reads as the system, not a product called Golden Spike Goods */}
          <p className="eyebrow mb-4">Case study &middot; Golden Spike Goods, my resale business</p>
          <h2 className="section-title mb-5">Custom retail operations system</h2>
          <p className="section-copy">
            Since 2019, I&apos;ve operated a resale business that originally relied on an increasingly
            complicated Google spreadsheet. I designed and built a custom internal operations system to
            replace it, bringing the different parts of the business into one application built around how we
            actually work.
          </p>
        </div>

        {/* Before is deliberately plain; after carries the accent */}
        <div className="mt-10 grid md:grid-cols-[1fr_auto_1fr] items-stretch gap-4 md:gap-5">
          <div className="rounded-card border border-dashed border-studio-line-strong p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-studio-subtle mb-2">Before</p>
            <p className="text-studio-muted leading-relaxed">
              One large spreadsheet with complex formulas, doing its best to track inventory, sales and
              payouts, with limited room to grow and easy to break.
            </p>
          </div>
          <div className="hidden md:flex items-center text-2xl text-studio-subtle" aria-hidden="true">
            &rarr;
          </div>
          <div className="card p-6 border-l-2 border-l-accent-teal">
            <p className="eyebrow !text-xs mb-2">After</p>
            <p className="text-studio-text leading-relaxed">
              An integrated operations application that covers the whole path, from intake and listing
              preparation to sales, expenses, consignment and reporting.
            </p>
          </div>
        </div>

        <figure className="mt-12">
          <div className="shot p-1.5 sm:p-2 shadow-card">
            {/* Pre-optimized WebP plus the original PNG for full-size viewing; next/image would need sharp on the VPS */}
            <picture>
              <source
                type="image/webp"
                srcSet={`${IMAGE}-1024.webp 1024w, ${IMAGE}.webp 2048w`}
                sizes="(min-width: 1200px) 1136px, calc(100vw - 64px)"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMAGE}.png`}
                width={2048}
                height={981}
                loading="lazy"
                alt="Golden Spike Goods dashboard showing pipeline counts, sell-through rate, revenue and profit cards, a 30-day sales chart and inventory by status, using demonstration data"
                className="w-full h-auto rounded-[0.5rem]"
              />
            </picture>
          </div>
          <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
            <span className="caption">Golden Spike Goods internal operations dashboard — demonstration data.</span>
            <a href={`${IMAGE}.png`} target="_blank" rel="noopener noreferrer" className="text-link text-sm shrink-0">
              View full size
              <span aria-hidden="true">&#8599;</span>
            </a>
          </figcaption>
        </figure>

        <div className="mt-12 grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-12">
          <h3 className="text-lg font-display font-semibold text-studio-text">What it handles</h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {workflow.map((item) => (
              <li key={item} className="flex gap-3 text-studio-muted leading-relaxed">
                <span className="bullet" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <a href="/services/custom-software" className="text-link mt-8">
          More about custom business software
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
