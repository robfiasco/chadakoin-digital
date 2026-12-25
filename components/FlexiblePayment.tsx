// Rendered beside Partners in one band (see app/page.tsx), so it is a panel rather than a full section.
export default function FlexiblePayment() {
  return (
    <section id="payment" className="card p-7 md:p-8 h-full">
      <h2 className="card-title mb-3">Flexible payment</h2>
      <p className="text-studio-muted leading-[1.7]">
        Most projects are paid the traditional way. For local Jamestown businesses I&apos;m happy to barter. A
        trade for services, goods or ad space can work for both sides, and we can usually find a fair way to make
        it work.
      </p>
    </section>
  );
}
