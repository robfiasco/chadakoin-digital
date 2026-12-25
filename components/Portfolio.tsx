export default function Portfolio() {
  const projects = [
    {
      id: 'cdir',
      title: 'CDIR',
      badge: null,
      purpose:
        'Jamestown-area music and the Live On Tape Delay archive deserved somewhere anyone could tune in, any time.',
      shows: 'Live streaming, real-time data, embeddable players',
      description: [
        'Built and operate a 24/7 internet radio station that archives Jamestown-area music and keeps the latest Live On Tape Delay episodes in rotation.',
        'Under the hood: an Icecast stream in two bitrates with automatic fallback, live now-playing and up-next data from a public JSON feed, a live listener count, lock-screen and car controls, and an embeddable player already running on liveontapedelay.com.',
      ],
      image: { src: '/cdir-preview.webp', alt: 'CDIR radio player', width: 800, height: 477 },
      link: 'https://radio.chadakoindigital.com/',
      linkLabel: 'Open Project',
    },
    {
      id: 'live-on-tape-delay',
      title: 'Live On Tape Delay',
      badge: 'Media and community platform',
      purpose:
        'I built a media and community platform that gives listeners a reason to return between episodes, not just a place to find the weekly podcast.',
      shows: 'Search and playback, member sign-in, integrations, games, standings and shareable results',
      description: [
        "Independently designed and built for Jamestown's longest-running podcast: search and playback across more than 600 episodes, including timestamped transcripts, plus live CDIR radio and a members-only video channel with a live guide.",
        'Members sign in with Discord or Patreon and play interactive games and daily challenges, with streaks, engagement points, weekly and seasonal standings, and personalized result cards they can share.',
      ],
      image: { src: '/lotd-preview.webp', alt: 'Live On Tape Delay homepage with the latest episode and CDIR radio player', width: 1200, height: 590 },
      link: 'https://liveontapedelay.com/',
      linkLabel: 'Visit liveontapedelay.com',
    },
    {
      id: 'tarp-skunks',
      title: 'Jamestown Tarp Skunks Fan Guide',
      badge: null,
      purpose: 'Fans needed the schedule, promotions and team history in one easy place.',
      shows: 'Schedules and archives, original graphics',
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

  type Project = (typeof projects)[number];
  const featured = projects.find((project) => project.id === 'live-on-tape-delay')!;
  const others = projects.filter((project) => project.id !== featured.id);

  function Shows({ project }: { project: Project }) {
    return (
      <p className="caption">
        <span className="font-mono text-xs uppercase tracking-wider text-accent-teal">Shows </span>
        {project.shows}
      </p>
    );
  }

  function ProjectLink({ project }: { project: Project }) {
    return (
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link">
        {project.linkLabel}
        <span aria-hidden="true">&rarr;</span>
      </a>
    );
  }

  return (
    <section id="projects" className="section band-alt">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="accent-line mb-6" />
          <h2 className="section-title mb-5">Other projects</h2>
          <p className="section-copy">
            These are independently developed products that demonstrate my capabilities and commitment to the
            Jamestown community.
          </p>
        </div>

        {/* Live On Tape Delay gets a full-width row so the platform and its screenshot have room */}
        <article id={featured.id} className="card p-6 md:p-9 grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-10 items-center">
          <div>
            {featured.badge && <p className="eyebrow !text-xs mb-3">{featured.badge}</p>}
            <h3 className="card-title md:text-[1.75rem] mb-4">{featured.title}</h3>
            <div className="space-y-4">
              <p className="text-studio-text leading-relaxed md:text-[1.0625rem]">{featured.purpose}</p>
              {featured.description.map((paragraph) => (
                <p key={paragraph} className="text-studio-muted leading-[1.7]">
                  {paragraph}
                </p>
              ))}
              <Shows project={featured} />
            </div>
            <div className="mt-4">
              <ProjectLink project={featured} />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featured.image.src}
            alt={featured.image.alt}
            width={featured.image.width}
            height={featured.image.height}
            loading="lazy"
            className="shot w-full h-auto shadow-card"
          />
        </article>

        {/* Deliberately quieter than the feature: smaller titles, same frame and link treatment */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {others.map((project) => (
            <article key={project.id} id={project.id} className="card p-6 md:p-7 flex flex-col">
              <h3 className="text-xl font-display font-semibold tracking-tight text-studio-text mb-3">{project.title}</h3>
              <div className="space-y-3 mb-6">
                <p className="text-studio-text leading-relaxed">{project.purpose}</p>
                {project.description.map((paragraph) => (
                  <p key={paragraph} className="text-studio-muted leading-[1.7]">
                    {paragraph}
                  </p>
                ))}
                <Shows project={project} />
              </div>
              {/* Pinned to the bottom so images and links line up across cards of different text lengths */}
              <div className="mt-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  loading="lazy"
                  className="shot w-full aspect-[16/9] object-cover object-left-top mb-4"
                />
                <ProjectLink project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
