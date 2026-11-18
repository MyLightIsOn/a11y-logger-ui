import { createHash, timingSafeEqual } from 'node:crypto';

const REALM = 'A11y Logger design system';

/** Hashing first gives both sides the same length, which timingSafeEqual requires. */
function matches(given: string, expected: string): boolean {
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

/** The user and password from an `Authorization: Basic ...` header, or null if it has none. */
export function parseBasicAuth(header: string | null): { user: string; password: string } | null {
  const [scheme, encoded] = header?.split(' ') ?? [];
  if (scheme?.toLowerCase() !== 'basic' || !encoded) return null;
  let decoded: string;
  try {
    decoded = Buffer.from(encoded, 'base64').toString('utf8');
  } catch {
    return null;
  }
  const colon = decoded.indexOf(':');
  if (colon < 0) return null;
  return { user: decoded.slice(0, colon), password: decoded.slice(colon + 1) };
}

/**
 * Checks a request against the configured login.
 * Returns null when the request may continue, or the response to send instead.
 * With no login configured it refuses everything, so a missing environment variable can never
 * leave the site open.
 */
export function checkBasicAuth(
  request: Request,
  env: { STORYBOOK_USER?: string; STORYBOOK_PASSWORD?: string }
): Response | null {
  const { STORYBOOK_USER: user, STORYBOOK_PASSWORD: password } = env;
  if (!user || !password) {
    return new Response('The Storybook login is not configured.', {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  const given = parseBasicAuth(request.headers.get('authorization'));
  // Evaluate both comparisons so the response time does not reveal which one failed.
  const userOk = matches(given?.user ?? '', user);
  const passwordOk = matches(given?.password ?? '', password);
  if (given && userOk && passwordOk) return null;

  return new Response('Sign in to view the design system.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
    },
  });
}
