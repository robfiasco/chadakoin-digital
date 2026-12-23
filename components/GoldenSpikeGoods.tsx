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
    <section id="golden-spike-goods" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="glass rounded-2xl p-8 md:p-14 border border-white/10">
          <div className="max-w-3xl">
            <p className="text-accent-teal font-mono text-sm uppercase tracking-[0.22em] mb-4">Case study</p>
            <h2 className="section-title mb-6">Custom retail operations system: Golden Spike Goods</h2>
            <p className="section-copy mb-4">
              Since 2019, I&apos;ve operated a resale business that originally relied on an increasingly
              complicated Google spreadsheet. I designed and built a custom internal operations system to
              replace it, bringing the different parts of the business into one application built around how we
              actually work.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 my-10">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <p className="text-accent-teal font-mono text-xs uppercase tracking-wider mb-2">Before</p>
              <p className="text-studio-muted leading-relaxed">
                One large spreadsheet with complex formulas, doing its best to track inventory, sales and
                payouts, with limited room to grow and easy to break.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <p className="text-accent-teal font-mono text-xs uppercase tracking-wider mb-2">After</p>
              <p className="text-studio-muted leading-relaxed">
                An integrated operations application that covers the whole path, from intake and listing
                preparation to sales, expenses, consignment and reporting.
              </p>
            </div>
          </div>

          <h3 className="text-lg font-display font-semibold text-studio-text mb-4">What it handles</h3>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 max-w-4xl">
            {workflow.map((item) => (
              <li key={item} className="flex gap-3 text-studio-muted leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <figure className="mt-10">
            {/* Pre-optimized WebP plus the original PNG for full-size viewing; next/image would need sharp on the VPS */}
            <picture>
              <source
                type="image/webp"
                srcSet={`${IMAGE}-1024.webp 1024w, ${IMAGE}.webp 2048w`}
                sizes="(min-width: 1152px) 1040px, (min-width: 768px) calc(100vw - 160px), calc(100vw - 112px)"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMAGE}.png`}
                width={2048}
                height={981}
                loading="lazy"
                alt="Golden Spike Goods dashboard showing pipeline counts, sell-through rate, revenue and profit cards, a 30-day sales chart and inventory by status, using demonstration data"
                className="w-full h-auto rounded-xl border border-white/10"
              />
            </picture>
            <figcaption className="text-sm text-studio-muted mt-3">
              Golden Spike Goods internal operations dashboard — demonstration data.{' '}
              <a
                href={`${IMAGE}.png`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-accent-blue hover:text-accent-teal transition-colors"
              >
                View full size
              </a>
            </figcaption>
          </figure>

          <a
            href="/services/custom-software"
            className="inline-flex items-center gap-2 min-h-[44px] mt-6 text-accent-blue hover:text-accent-teal transition-colors"
          >
            More about custom business software
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
