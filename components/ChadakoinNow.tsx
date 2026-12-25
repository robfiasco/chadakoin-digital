const screens = ['Home', 'News', 'Events', 'Sports', 'Visit'];

// What the app proves I can build, in terms a business owner would recognize.
const capabilities = [
  'Native iOS and web apps from one codebase',
  'Data pulled together from many sources',
  'API integrations',
  'Automatic content updates',
  'Notifications and reminders',
  'Weather',
  'Location-based community information',
  'Advertising and sponsorship placements for local businesses',
  'A live product I keep running and improving',
];

// The original copy, split into labeled columns so it scans instead of reading as one block.
const details = [
  {
    title: 'The app',
    body: 'Designed, built and maintain Jamestown’s all-in-one local information hub for recycling, parking, events, news, weather and live community radio, shipped on iOS and the web from a single Expo/React Native codebase.',
  },
  {
    title: 'For local businesses',
    body: 'It also has built-in advertising and sponsorship placements for local businesses: featured business placements, a presenting sponsor spot on the home screen, extended business profiles, Business Stories, featured events and founding partner offers, with placement previews and a published rate card.',
  },
  {
    title: 'Under the hood',
    body: 'A Vercel backend that aggregates and caches city, utility, news and event feeds (mostly RSS, ICS and scraped pages with no APIs), iOS home screen widgets, local recycling and parking reminders, Apple WeatherKit, and a live radio player with lock-screen and car controls. Cached fallbacks keep alerts visible when a source goes down.',
  },
];

export default function ChadakoinNow() {
  return (
    <section id="chadakoin-now" className="section band-alt">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-12 items-end">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Featured project</p>
            <h2 className="section-title mb-5">Chadakoin Now</h2>
            <p className="section-copy">
              Jamestown already has good resources, but they are spread across city sites, utility pages, news
              outlets and event calendars. I built Chadakoin Now to bring them together, so residents get useful
              daily information in one place and visitors can discover local businesses. It is an independent
              project, not an official city app.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-start xl:items-center lg:justify-self-end">
            <a
              href="https://apps.apple.com/us/app/chadakoin-now/id6783802593"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Download on the App Store
            </a>
            <a href="https://now.chadakoindigital.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Open the app
            </a>
          </div>
        </div>

        {/* Full content width so the screens are big enough to judge; swipeable with snap on phones */}
        <div
          role="region"
          aria-label="Chadakoin Now screenshots"
          tabIndex={0}
          className="mt-12 -mx-6 px-6 md:mx-0 md:px-0 flex md:grid md:grid-cols-5 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-6 pb-3 md:pb-0"
        >
          {screens.map((screen) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={screen}
              src={`/chadakoin-now-${screen.toLowerCase()}.webp`}
              srcSet={`/chadakoin-now-${screen.toLowerCase()}-240.webp 240w, /chadakoin-now-${screen.toLowerCase()}.webp 460w`}
              sizes="(min-width: 1152px) 214px, (min-width: 768px) 19vw, 70vw"
              alt={`Chadakoin Now ${screen} screen`}
              width={460}
              height={999}
              loading="lazy"
              className="w-[70%] sm:w-[42%] md:w-full shrink-0 snap-start rounded-[1.25rem] border border-studio-line shadow-card"
            />
          ))}
        </div>
        <p className="caption mt-3 md:hidden" aria-hidden="true">
          Swipe for more screens
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-8 md:gap-10">
          {details.map((detail) => (
            <div key={detail.title}>
              <h3 className="text-lg font-display font-semibold text-studio-text mb-2">{detail.title}</h3>
              <p className="text-[0.9375rem] leading-[1.7] text-studio-muted">{detail.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-studio-line">
          <h3 className="text-lg font-display font-semibold text-studio-text mb-5">What it shows I can build</h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {capabilities.map((item) => (
              <li key={item} className="flex gap-3 text-studio-muted leading-relaxed">
                <span className="bullet" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
