// Deliberately small and styled like FlexiblePayment: secondary to the main small-business offer.
export default function Partners() {
  return (
    <section id="partners" className="pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-xl border p-6 md:p-8 bg-studio-card border-white/5">
          <div className="flex gap-4">
            <div className="w-1 rounded-full bg-accent-teal shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-studio-text mb-3">
                Designers, marketers and agencies
              </h2>
              <p className="text-studio-muted leading-relaxed md:text-lg">
                Already working with a designer or marketing professional? I&apos;m happy to provide the custom
                software, applications and technical implementation behind their ideas. I also welcome
                collaborative projects, referrals and subcontracting work from local designers, marketers,
                freelancers and agencies who need a reliable technical partner.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
