import { BOOKING_URL } from '@/lib/contact';
import { SITE_URL, type Service } from '@/lib/services';

const towns = ['Jamestown', 'Lakewood', 'Falconer', 'Celoron', 'Bemus Point', 'Fredonia', 'Dunkirk'];

export const AREA_SERVED = [
  ...towns.map((town) => ({ '@type': 'City', name: `${town}, NY` })),
  { '@type': 'City', name: 'Warren, PA' },
];

// Stable id so each Service on a service page can point back at the business as its provider.
const BUSINESS_ID = `${SITE_URL}/#business`;

// Town and state only, and no phone or email: those stay behind the click-to-reveal buttons.
export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: 'Chadakoin Digital',
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/og-image.png`,
  description:
    'One-person software studio in Jamestown, NY building custom business software, web and mobile apps, dashboards, automation, booking and ordering tools and websites for local businesses.',
  founder: { '@type': 'Person', name: 'Rob Fiasco' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jamestown',
    addressRegion: 'NY',
    addressCountry: 'US',
  },
  areaServed: AREA_SERVED,
  priceRange: '$$',
  sameAs: [
    'https://apps.apple.com/us/app/chadakoin-now/id6783802593',
    'https://liveontapedelay.com/',
    'https://now.chadakoindigital.com',
    'https://radio.chadakoindigital.com/',
  ],
  potentialAction: {
    '@type': 'ReserveAction',
    target: BOOKING_URL,
    name: 'Book a free 30-minute chat',
  },
};

export function serviceJsonLd(service: Service) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.schemaName ?? service.h1,
    serviceType: service.schemaName ?? service.cardTitle,
    description: service.description,
    url,
    provider: { '@type': 'ProfessionalService', '@id': BUSINESS_ID, name: 'Chadakoin Digital', url: SITE_URL },
    areaServed: AREA_SERVED,
    // Custom-quote services publish no price, so they get no Offer.
    ...(service.startingPrice != null && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: service.startingPrice, priceCurrency: 'USD' },
      },
    }),
  };
}

// Built from the same strings the page renders, so the markup always matches the visible FAQ.
export function faqJsonLd(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

// Escapes "<" so page text can never close the script tag early.
export function toJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
