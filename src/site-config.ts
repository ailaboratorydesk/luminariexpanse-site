/** True only for a legacy staging build (LX_PREVIEW=1): every page gets noindex and robots.txt blocks crawlers. */
export const PREVIEW = process.env.LX_PREVIEW === '1';
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const LIVE_ORIGIN = 'https://luminariexpanse.com';
