// Timeline and background as Rob confirmed them (Dec 2026). No titles, employers or numbers beyond these.
// Facts restated from the copy below, only to make the experience easy to scan. Nothing added.
const background = [
  { when: '2007', what: 'Left Jamestown' },
  { when: '9 years', what: 'Enterprise resource planning software: implementation, workflows, testing' },
  { when: '5 years', what: 'Fintech: customer experience, payments, operational risk, reporting and financial operations' },
  { when: '2025', what: 'Returned to Jamestown; Chadakoin Digital began taking shape late that year' },
];

// Rob's own list (Dec 2026). Kept generic on purpose: no employers or industries named.
const experience = [
  { label: 'Quote-to-cash systems', text: 'quoting, job and labor billing, expenses, and invoicing' },
  { label: 'Inventory & asset tracking', text: 'multi-location stock, parts, and depreciation' },
  { label: 'Custom reporting & configurations', text: 'tailored reports and per-client software options' },
  {
    label: 'Treasury, payments & controls',
    text: 'high-value bank transfers, multi-party approval workflows, reconciliation, and regulatory compliance',
  },
  { label: 'Software testing & QA management', text: 'end-to-end release testing, test scripts, and leading a QA team' },
  { label: 'Product design & problem-solving', text: 'improving workflows and translating business needs for developers' },
  {
    label: 'Training & ongoing support',
    text: 'documentation, on-site walkthroughs, demo videos, and primary client support',
  },
];

const projects = [
  { label: 'Live On Tape Delay', href: 'https://liveontapedelay.com/', text: 'the podcast I co-host' },
  { label: 'CDIR', href: 'https://radio.chadakoindigital.com/', text: 'a 24/7 internet radio station for Jamestown-area music' },
  { label: 'Chadakoin Now', href: '#chadakoin-now', text: 'a local information app for Jamestown' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto">
        <div className="accent-line mb-6" />
        <h2 className="section-title mb-10">About Rob</h2>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-14">
          <div className="max-w-copy space-y-5">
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
            <p className="border-l-2 border-accent-teal pl-5 py-1 text-lg md:text-xl font-display font-semibold text-studio-text leading-snug">
              I understand how businesses operate, not just how software is built.
            </p>
            <div className="card-quiet p-6">
              <h3 className="text-lg font-display font-semibold text-studio-text mb-2">Full-system experience</h3>
              <p className="text-studio-muted leading-relaxed mb-4">
                I&apos;ve worked across every stage of a business system—design, testing, rollout, training,
                financial controls, and support—so I understand how the whole thing fits together when I build
                yours.
              </p>
              <ul className="space-y-2.5">
                {experience.map((item) => (
                  <li key={item.label} className="flex gap-3 text-[0.9375rem] leading-relaxed text-studio-muted">
                    <span className="bullet" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-studio-text">{item.label}</span> — {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="section-copy">
              Chadakoin Digital began taking shape in late 2025 while I was still working full time, starting
              with CDIR internet radio and evolving into Chadakoin Now and other independent products. What
              began as building useful things for myself and my community developed into an opportunity to make
              custom software accessible to small businesses. You work directly with me, from the first
              conversation through launch and ongoing support.
            </p>
          </div>

          <aside className="card p-7 self-start" aria-label="Background at a glance">
            <h3 className="text-lg font-display font-semibold text-studio-text mb-5">Background</h3>
            <ol className="space-y-5">
              {background.map((item) => (
                <li key={item.when} className="grid grid-cols-[5rem_1fr] gap-4">
                  <span className="font-mono text-sm text-accent-teal pt-0.5">{item.when}</span>
                  <span className="text-studio-muted leading-relaxed">{item.what}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="mt-14 pt-10 border-t border-studio-line grid lg:grid-cols-[1fr_1.5fr] gap-6 lg:gap-14">
          <div>
            <p className="eyebrow mb-3">Why Jamestown</p>
            <p className="section-copy">
              I grew up in Jamestown and live here now, so I want local businesses to have the same quality tools
              bigger markets take for granted. Outside of client work, I build for the community too:
            </p>
          </div>
          <ul className="grid sm:grid-cols-3 gap-4">
            {projects.map((project) => (
              <li key={project.label} className="card-quiet p-5">
                <a
                  href={project.href}
                  {...(project.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center min-h-[44px] -my-2.5 font-semibold text-studio-text underline decoration-studio-line-strong underline-offset-4 hover:decoration-accent-teal"
                >
                  {project.label}
                </a>
                <p className="caption mt-1">{project.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
