import { BOOKING_LABEL, bookingHref, bookingIsExternal } from '@/lib/contact';

// The one solid-blue button on every page, so the consultation is always the obvious next step.
export default function BookingButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={bookingHref}
      {...(bookingIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn-primary ${className}`}
    >
      {BOOKING_LABEL}
    </a>
  );
}
