const steps = [
  {
    title: 'Understand the problem',
    body: 'We talk for 30 minutes on Google Meet or over coffee in Jamestown. You tell me what is slowing you down.',
  },
  {
    title: 'Recommend the right solution',
    body: 'Sometimes that is something custom. Sometimes a product you can already use fits, or a third-party tool is worth connecting. I will tell you which, and why.',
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
    <section id="how-i-work" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="accent-line mb-6" />
        <h2 className="section-title mb-6">How I work</h2>
        <p className="section-copy max-w-4xl mb-12">
          You work with me from the first conversation to launch and after. Nobody passes you between
          salespeople, project managers and developers, and you always know who to call.
        </p>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => (
            <li key={step.title} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <p className="text-accent-teal font-mono text-sm mb-2" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="text-lg font-display font-semibold text-studio-text mb-2">{step.title}</h3>
              <p className="text-studio-muted leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="section-copy max-w-4xl mb-12">
          I use modern development tools, including AI-assisted ones where they help. The requirements, the
          implementation, the testing and the accountability stay with me.
        </p>

        <h3 className="text-xl md:text-2xl font-display font-bold text-studio-text mb-4">What you can count on</h3>
        <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 max-w-5xl">
          {commitments.map((item) => (
            <li key={item} className="flex gap-3 section-copy">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
