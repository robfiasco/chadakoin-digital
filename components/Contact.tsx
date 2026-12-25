'use client';

import { useState } from 'react';
import BookingButton from '@/components/BookingButton';
import { BOOKING_NOTE, assembleEmail } from '@/lib/contact';

type Revealed = { label: string; href: string } | null;

const secondaryButton = 'btn-secondary !px-6';

function RevealButton({ label, onReveal }: { label: string; onReveal: () => Revealed | Promise<Revealed> }) {
  const [revealed, setRevealed] = useState<Revealed>(null);
  const [failed, setFailed] = useState(false);

  async function reveal() {
    try {
      setRevealed(await onReveal());
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="flex justify-center">
      {/* Wrapper exists so screen readers announce the value that replaces the button */}
      <div aria-live="polite">
        {revealed ? (
          <a href={revealed.href} className={`${secondaryButton} text-accent-teal break-all`}>
            {revealed.label}
          </a>
        ) : (
          <button type="button" onClick={reveal} className={secondaryButton}>
            {failed ? 'Try again' : label}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Contact({ hasPhone }: { hasPhone: boolean }) {
  return (
    <section id="contact" className="section band-alt">
      <div className="max-w-4xl mx-auto">
        <div className="card shadow-card p-8 md:p-14 text-center">
          <div className="accent-line mx-auto mb-6" />
          <h2 className="section-title mb-5">Let&apos;s build something</h2>

          <p className="section-copy max-w-2xl mx-auto mb-10">
            Got a spreadsheet, a process or a problem that eats your time? Tell me about it.
          </p>

          <BookingButton />
          <p className="caption mt-4 mb-10">{BOOKING_NOTE}</p>

          <p className="caption mb-4">Or reach me directly:</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <RevealButton
              label="Email me"
              onReveal={() => {
                const email = assembleEmail();
                return { label: email, href: `mailto:${email}` };
              }}
            />
            {hasPhone && (
              <RevealButton
                label="Text me"
                onReveal={async () => {
                  // POST with a custom header: the route rejects plain GETs and cross-site requests
                  const res = await fetch('/api/phone', {
                    method: 'POST',
                    cache: 'no-store',
                    headers: { 'X-Requested-With': 'chadakoin-reveal' },
                  });
                  if (!res.ok) throw new Error('Phone unavailable');
                  const phone: { display: string; href: string } = await res.json();
                  return { label: phone.display, href: `sms:${phone.href}` };
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
