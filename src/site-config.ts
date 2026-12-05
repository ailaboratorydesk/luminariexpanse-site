/** True for the github.io staging preview: every page gets noindex and robots.txt blocks crawlers. */
export const PREVIEW = process.env.LX_PRODUCTION !== '1';
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const LIVE_ORIGIN = 'https://luminariexpanse.com';
