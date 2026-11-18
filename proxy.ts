// Vercel Routing Middleware (see `proxy` in vercel.json). Runs before the CDN cache on every
// request, so Storybook is behind a login on every path, static files included.
import { next } from '@vercel/functions';

import { checkBasicAuth } from './deploy/basic-auth.js';

export default function proxy(request: Request) {
  return checkBasicAuth(request, process.env) ?? next();
}
