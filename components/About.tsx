// Timeline and background as Rob confirmed them (Dec 2026). No titles, employers or numbers beyond these.
const projects = [
  { label: 'Live On Tape Delay', href: 'https://liveontapedelay.com/', text: 'the podcast I co-host' },
  { label: 'CDIR', href: 'https://radio.chadakoindigital.com/', text: 'a 24/7 internet radio station for Jamestown-area music' },
  { label: 'Chadakoin Now', href: '#chadakoin-now', text: 'a local information app for Jamestown' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="accent-line mb-6" />
        <h2 className="section-title mb-8">About Rob</h2>

        <div className="glass rounded-2xl p-8 md:p-14 border border-white/10">
          <div className="max-w-3xl space-y-5">
            <p className="section-copy">
              I&apos;m Rob Fiasco, the founder of Chadakoin Digital. I grew up in Jamestown, left in 2007 and
              returned in 2025. During those 18 years, I built a career spanning enterprise software
              implementation, customer experience, financial technology and treasury operations.
            </p>
            <p className="section-copy">
              I spent nine years working with enterprise resource planning software, helping businesses
              implement systems, troubleshoot complex workflows, test software and translate operational needs
              into technical solutions. I then spent five years in fintech, working across customer experience,
              payments, operational risk, reporting and financial operations.
            </p>
            <p className="section-copy text-studio-text font-semibold">
              I understand how businesses operate, not just how software is built.
            </p>
            <p className="section-copy">
              Chadakoin Digital began taking shape in late 2025 while I was still working full time, starting
              with CDIR internet radio and evolving into Chadakoin Now and other independent products. What
              began as building useful things for myself and my community developed into an opportunity to make
              custom software accessible to small businesses. You work directly with me, from the first
              conversation through launch and ongoing support.
            </p>
          </div>

          <div className="max-w-3xl mt-10 pt-8 border-t border-white/10">
            <p className="text-accent-teal font-mono text-sm uppercase tracking-[0.22em] mb-4">Why Jamestown</p>
            <p className="section-copy mb-4">
              Being away gave me a better sense of what works for a business and what doesn&apos;t. Now I build
              for this community, not just for businesses that happen to be in it:
            </p>
            <ul className="space-y-3">
              {projects.map((project) => (
                <li key={project.label} className="flex gap-3 section-copy">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
                  <span>
                    <a
                      href={project.href}
                      {...(project.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-studio-text underline decoration-white/30 underline-offset-4 hover:decoration-accent-teal">
                      {project.label}
                    </a>
                    , {project.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
