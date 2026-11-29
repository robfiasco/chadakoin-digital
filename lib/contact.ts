// Stored as pieces and only joined in the browser after a click, so the address never
// appears as plain text or in a mailto: href in the served HTML. The phone number lives in
// CONTACT_PHONE on the server and is fetched from /api/phone on click.

// [name, domain]
export const CONTACT_EMAIL: [string, string] = ['rob', 'robfiasco.dev'];

export const BOOKING_URL = 'https://calendar.app.google/zsP3jzmzEnzajzpd9';

export const BOOKING_LABEL = 'Book a free 30-min chat';
export const BOOKING_NOTE = 'Talk on Google Meet, or grab a coffee in Jamestown.';

export const bookingHref = BOOKING_URL || '#contact';
export const bookingIsExternal = BOOKING_URL.startsWith('http');

export function assembleEmail() {
  return CONTACT_EMAIL.join('@');
}
