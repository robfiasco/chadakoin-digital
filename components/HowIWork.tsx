const steps = [
  {
    title: 'Understand the problem',
    body: 'We talk for 30 minutes on Google Meet or over coffee in Jamestown. You tell me what is slowing you down.',
  },
  {
    title: 'Design the custom solution',
    body: "Whether you're replacing spreadsheets, stitching together disconnected tools, or starting from scratch, I put together a straightforward plan built around your workflow.",
  },
  {
    title: 'Agree on scope and a fixed price',
    body: 'You get a written scope and a fixed quote before any work begins. Larger systems can be delivered in phases, with scope and milestones agreed up front.',
  },
  {
    title: 'Build and test',
    body: 'I build it and test it before you see it.',
  },
  {
    title: 'Review together and launch',
    body: 'We go through it together before it goes live.',
  },
  {
    title: 'Ongoing support, as agreed',
    body: 'The optional care plan, or minor changes at $35 an hour when you need them. Support for larger systems is scoped with the project.',
  },
];

// Only practices that are actually in place and match the care plan terms. No certifications or guarantees.
const commitments = [
  'Prices on this site, and a fixed quote before any work begins',
  'You talk to me directly, not an account manager',
  'The domain is always yours',
  'Built to work well on phones as well as computers',
  'Built with accessibility in mind: readable text, keyboard navigation and labeled controls',
  'Security-conscious by default: HTTPS, and no data collected that the job does not need',
  'Built with common, well-supported tools so it stays easy to maintain',
  'Optional care plan or hourly support, whichever suits you',
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="section">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14">
          <div className="accent-line mb-6" />
          <h2 className="section-title mb-5">How I work</h2>
          <p className="section-copy">
            You work with me from the first conversation to launch and after. Nobody passes you between
            salespeople, project managers and developers, and you always know who to reach.
          </p>
        </div>

        {/* A connected progression: a vertical rail on phones, two rows of three on one line from lg up.
            The line is each step's border, so there is no gap between steps. */}
        <ol className="grid lg:grid-cols-3 lg:gap-y-12">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative border-l border-studio-line-strong pl-7 pb-9 last:pb-0 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-7 lg:pb-0 lg:pr-10"
            >
              <span
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-teal ring-4 ring-studio-bg lg:left-0 lg:-top-[5px]"
                aria-hidden="true"
              />
              <p className="caption font-mono mb-1" aria-hidden="true">
                Step {index + 1}
              </p>
              <h3 className="text-lg font-display font-semibold text-studio-text mb-2">{step.title}</h3>
              <p className="text-studio-muted leading-[1.7] max-w-sm">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-12">
          <p className="section-copy border-l-2 border-accent-teal pl-5 self-start">
            I use modern development tools, including AI-assisted ones where they help. The requirements, the
            implementation, the testing and the accountability stay with me.
          </p>

          <div className="card p-7 md:p-8">
            <h3 className="card-title mb-5">What you can count on</h3>
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
              {commitments.map((item) => (
                <li key={item} className="flex gap-3 text-studio-muted leading-relaxed">
                  <span className="bullet" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
