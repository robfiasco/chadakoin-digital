'use client';

const footerLink =
  'inline-flex items-center min-h-[44px] text-studio-muted text-sm hover:text-studio-text transition-colors';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 pb-12 pt-8">
      {/* Stacks on phones (year, tagline, links) and sits on one row from md up */}
      <div className="max-w-7xl mx-auto border-t border-studio-line pt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <p className="text-studio-muted text-sm">© {currentYear} Chadakoin Digital</p>
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">
          <p className="text-studio-muted text-sm">Custom Software · Jamestown, NY</p>
          <nav aria-label="Footer" className="flex items-center gap-6">
            <a href="/services" className={footerLink}>
              Services
            </a>
            <a href="/privacy" className={footerLink}>
              Privacy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
