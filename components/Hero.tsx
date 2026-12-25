import BookingButton from '@/components/BookingButton';
import { BOOKING_NOTE } from '@/lib/contact';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pt-[12.5rem] sm:pt-[17rem] pb-16 md:pb-20 lg:min-h-[min(100vh,56rem)] lg:flex lg:items-center lg:pt-32 lg:pb-24"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="max-w-4xl hero-copy">
          <p className="eyebrow mb-5">Chadakoin Digital</p>
          <h1 className="text-[2.375rem] sm:text-5xl lg:text-[3.75rem] font-display font-extrabold leading-[1.05] tracking-tight text-studio-text">
            Custom software for Jamestown businesses.
          </h1>
          {/* Promoted to a subhead directly under the H1 */}
          <p className="mt-5 flex items-center gap-3 text-lg sm:text-xl md:text-2xl font-semibold text-studio-text">
            <span className="h-6 w-1 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
            Enterprise experience. Small business focus.
          </p>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-studio-muted max-w-copy leading-[1.65]">
            I&apos;m Rob Fiasco. I build software around the way your business actually works. From modern
            websites to complete business management systems, I help Jamestown and Chautauqua County
            businesses simplify operations, connect their tools and spend less time doing things manually.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
            <BookingButton />
            <a href="#services" className="btn-secondary">
              See what I build
            </a>
          </div>
          <p className="caption mt-4">{BOOKING_NOTE}</p>
          {/* A text link, not a third button, so the consultation stays the main call to action */}
          <a
            href="https://now.chadakoindigital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-1 text-sm"
          >
            Or try Chadakoin Now, my local app for Jamestown
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

      {/* One image for every width so only one file downloads: behind the nav and fading into the
          heading below lg (the section's top padding leaves room for it), the right 45% of the hero from lg up */}
      <div className="absolute inset-x-0 top-0 h-[19rem] sm:h-[26rem] lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[45%] lg:h-auto hero-photo-fade-x">
        {/* Pre-optimized in public/images; next/image would need sharp on the VPS to do the same */}
        <picture className="hero-photo-fade">
          <source
            type="image/webp"
            srcSet="/images/jamestown-erie-bridge-800.webp 637w, /images/jamestown-erie-bridge-1568.webp 1248w"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jamestown-erie-bridge-1568.jpg"
            srcSet="/images/jamestown-erie-bridge-800.jpg 637w, /images/jamestown-erie-bridge-1568.jpg 1248w"
            sizes="(min-width: 1024px) 45vw, 100vw"
            width={1248}
            height={1568}
            alt="Erie Railroad bridge reading Chicago, Jamestown, New York in downtown Jamestown"
            // Above the fold at every width, so it loads first rather than waiting on layout
            loading="eager"
            fetchPriority="high"
            // Centered on the bridge sign so "JAMESTOWN" survives every crop; only lightly dimmed so the photo still reads
            className="absolute inset-0 w-full h-full object-cover object-[62%_53%] brightness-[0.94]"
          />
        </picture>
      </div>
    </section>
  );
}
