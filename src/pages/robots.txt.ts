import { PREVIEW, LIVE_ORIGIN } from '../site-config';

export const GET = () =>
  new Response(PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${LIVE_ORIGIN}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
