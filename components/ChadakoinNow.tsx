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

export default function ChadakoinNow() {
  return (
    <section id="chadakoin-now" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="glass rounded-2xl p-8 md:p-14 border border-white/10 soft-glow">
          <div className="max-w-3xl">
            <p className="text-accent-teal font-mono text-sm uppercase tracking-[0.22em] mb-4">Featured project</p>
            <h2 className="section-title mb-6">Chadakoin Now</h2>
            <p className="section-copy mb-4">
              Jamestown already has good resources, but they are spread across city sites, utility pages, news
              outlets and event calendars. I built Chadakoin Now to bring them together, so residents get useful
              daily information in one place and visitors can discover local businesses. It is an independent
              project, not an official city app.
            </p>
            <p className="section-copy mb-4">
              Designed, built and maintain Jamestown’s all-in-one local information hub for recycling,
              parking, events, news, weather and live community radio, shipped on iOS and the web from a
              single Expo/React Native codebase.
            </p>
            <p className="section-copy mb-4">
              It also has built-in advertising and sponsorship placements for local businesses: featured
              business placements, a presenting sponsor spot on the home screen, extended business profiles,
              Business Stories, featured events and founding partner offers, with placement previews and a
              published rate card.
            </p>
            <p className="section-copy">
              Under the hood: a Vercel backend that aggregates and caches city, utility, news and event
              feeds (mostly RSS, ICS and scraped pages with no APIs), iOS home screen widgets, local
              recycling and parking reminders, Apple WeatherKit, and a live radio player with lock-screen
              and car controls. Cached fallbacks keep alerts visible when a source goes down.
            </p>

            <h3 className="text-lg font-display font-semibold text-studio-text mt-8 mb-4">What it shows I can build</h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {capabilities.map((item) => (
                <li key={item} className="flex gap-3 text-studio-muted leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            role="region"
            aria-label="Chadakoin Now screenshots"
            tabIndex={0}
            className="flex md:grid md:grid-cols-5 gap-4 md:gap-5 my-10 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 -mx-2 px-2 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal"
          >
            {screens.map((screen) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={screen}
                src={`/chadakoin-now-${screen.toLowerCase()}.webp`}
                srcSet={`/chadakoin-now-${screen.toLowerCase()}-240.webp 240w, /chadakoin-now-${screen.toLowerCase()}.webp 460w`}
                sizes="(min-width: 768px) 190px, 68vw"
                alt={`Chadakoin Now ${screen} screen`}
                width={460}
                height={999}
                loading="lazy"
                className="w-[68%] sm:w-[40%] md:w-full shrink-0 snap-start rounded-xl border border-white/10"
              />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://now.chadakoindigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full border border-white/20 text-studio-text font-semibold text-center hover:border-accent-teal/70 transition-colors"
            >
              Open the app
            </a>
            <a
              href="https://apps.apple.com/us/app/chadakoin-now/id6783802593"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full border border-white/20 text-studio-text font-semibold text-center hover:border-accent-teal/70 transition-colors"
            >
              Download on the App Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
