import { SITE_URL } from '@/lib/services';

// Read per request (not at build) so the number only lives in the server's .env.local, never in the repo or JS bundle.
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

// A real visitor reveals the number once or twice; anything past this is a scraper.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// In memory is enough for one pm2 process; it resets on restart, which is fine for this purpose.
const hits = new Map<string, number[]>();

function clientIp(req: Request) {
  // Cloudflare sets cf-connecting-ip; nginx passes x-forwarded-for
  return (
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    'unknown'
  );
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  // Keep the map from growing without bound
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function allowedHosts(req: Request) {
  const hosts = new Set([new URL(SITE_URL).host]);
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  // A browser can't forge Origin, so matching the request's own host is a true same-origin check
  if (host) hosts.add(host);
  return hosts;
}

// Same-origin only: the browser always sends Origin on a POST fetch; Referer is the fallback.
function sameOrigin(req: Request) {
  const source = req.headers.get('origin') ?? req.headers.get('referer');
  if (!source) return false;
  try {
    return allowedHosts(req).has(new URL(source).host);
  } catch {
    return false;
  }
}

export function POST(req: Request) {
  if (req.headers.get('x-requested-with') !== 'chadakoin-reveal' || !sameOrigin(req)) {
    return new Response(null, { status: 403, headers: NO_STORE });
  }
  if (rateLimited(clientIp(req))) {
    return new Response(null, { status: 429, headers: { ...NO_STORE, 'Retry-After': '600' } });
  }

  const digits = (process.env.CONTACT_PHONE ?? '').replace(/\D/g, '');
  if (digits.length !== 10) return new Response(null, { status: 404, headers: NO_STORE });

  const display = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  return Response.json({ display, href: `+1${digits}` }, { headers: NO_STORE });
}

// Direct visits and plain scrapers get nothing
export function GET() {
  return new Response(null, { status: 405, headers: { ...NO_STORE, Allow: 'POST' } });
}
