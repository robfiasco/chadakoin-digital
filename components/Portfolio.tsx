'use client';

export default function Portfolio() {
  const projects = [
    {
      title: 'CDIR',
      badge: null,
      description: [
        'Built and operate a 24/7 internet radio station that archives Jamestown-area music and keeps the latest Live On Tape Delay episodes in rotation.',
        'Under the hood: an Icecast stream in two bitrates with automatic fallback, live now-playing and up-next data from a public JSON feed, a live listener count, lock-screen and car controls, and an embeddable player already running on liveontapedelay.com.',
      ],
      image: { src: '/cdir-preview.webp', alt: 'CDIR radio player', width: 800, height: 477 },
      link: 'https://radio.chadakoindigital.com/cdir.html',
      linkLabel: 'Open Project',
    },
    {
      title: 'Live On Tape Delay',
      badge: null,
      description: [
        "Designed and shipped the full site for Jamestown's longest-running podcast, with all 600+ episodes in one place.",
        'Under the hood: search across episodes and timestamped transcripts, Discord and Patreon sign-in, a members-only video channel with a live guide, daily games with leaderboards, and a live radio player.',
      ],
      image: { src: '/lotd-preview.webp', alt: 'Live On Tape Delay homepage with the latest episode and CDIR radio player', width: 1200, height: 590 },
      link: 'https://liveontapedelay.com/',
      linkLabel: 'Visit liveontapedelay.com',
    },
    {
      title: 'Jamestown Tarp Skunks Fan Guide',
      badge: null,
      description: [
        'An independent fan guide for the Tarp Skunks: schedule, archive, promotions and team history. The team linked to it from their site and used the ticket stubs I designed on their game broadcast.',
      ],
      image: {
        src: '/tarp-skunks-preview.webp',
        alt: 'Jamestown Tarp Skunks Fan Guide schedule page',
        width: 800,
        height: 416,
      },
      link: 'https://tarp-skunks-2026.vercel.app/',
      linkLabel: 'Preview the fan guide',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <div className="accent-line mb-6" />
          <h2 className="section-title">Other projects</h2>
        </div>

        {/* Deliberately quieter than the Chadakoin Now feature: no glass, no glow, smaller titles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-colors"
            >
              <h3 className="text-xl font-display font-bold text-studio-text mb-3">{project.title}</h3>
              {project.badge && (
                <span className="inline-block mb-4 px-3 py-1 rounded-full border border-accent-teal/40 text-accent-teal text-xs font-mono uppercase tracking-wider">
                  {project.badge}
                </span>
              )}
              <div className="space-y-3 mb-5">
                {project.description.map((paragraph) => (
                  <p key={paragraph} className="text-studio-muted leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              {/* Pinned to the bottom so images and links line up across cards of different text lengths */}
              <div className="mt-auto">
                {project.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover object-left-top rounded-xl border border-white/10 mb-5"
                  />
                )}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] text-accent-blue hover:text-accent-teal transition-colors"
                >
                  {project.linkLabel}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
