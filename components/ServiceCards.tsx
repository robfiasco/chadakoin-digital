import { PRIMARY_SERVICES, SUPPORTING_SERVICES, type Service } from '@/lib/services';

type Heading = 'h2' | 'h3';

function ServiceCard({ service, primary, as: Title }: { service: Service; primary: boolean; as: Heading }) {
  return (
    <article
      className={`card card-interactive flex flex-col ${primary ? 'p-7 md:p-9 bg-studio-raised/60' : 'p-6'}`}
    >
      <Title className={primary ? 'card-title md:text-[1.75rem]' : 'text-lg md:text-xl font-display font-semibold tracking-tight text-studio-text'}>
        {service.cardTitle}
      </Title>
      <p className={`mt-3 mb-6 leading-relaxed text-studio-muted ${primary ? 'md:text-[1.0625rem]' : 'text-[0.9375rem]'}`}>
        {service.summary}
      </p>
      {/* Price block pinned to the bottom so prices line up across a row */}
      <div className="mt-auto pt-4 border-t border-studio-line">
        <p className={`font-semibold text-accent-teal ${primary ? 'text-lg' : ''}`}>{service.price}</p>
        <p className="caption mt-1">{service.timeline}</p>
        <a href={`/services/${service.slug}`} className="text-link mt-2">
          {service.linkLabel}
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </article>
  );
}

// Same grid on the homepage and /services: lead offerings in their own row, supporting offerings below.
export default function ServiceCards({ titleAs = 'h3' }: { titleAs?: Heading }) {
  return (
    <div className="space-y-10">
      <div>
        <p className="eyebrow mb-4">Custom systems</p>
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {PRIMARY_SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} primary as={titleAs} />
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow mb-4">Focused projects</p>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SUPPORTING_SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} primary={false} as={titleAs} />
          ))}
        </div>
      </div>
    </div>
  );
}
