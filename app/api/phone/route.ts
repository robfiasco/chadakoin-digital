// Read per request (not at build) so the number only lives in the server's .env.local, never in the repo or JS bundle.
export const dynamic = 'force-dynamic';

export function GET() {
  const digits = (process.env.CONTACT_PHONE ?? '').replace(/\D/g, '');
  if (digits.length !== 10) return new Response(null, { status: 404 });

  const display = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  return Response.json(
    { display, href: `+1${digits}` },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } },
  );
}
