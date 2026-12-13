// Post-build guard: routes, robots/noindex, local links, email and secret hygiene, CNAME.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const production = process.env.LX_PREVIEW !== '1';
const base = production ? '' : '/luminariexpanse-site';
const routes = JSON.parse(readFileSync('src/mirror/routes.json', 'utf8'));
const errors = [];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist);
const ALLOWED_EMAIL = 'author@luminariexpanse.com';
const EMAIL_PAGES = ['dist/privacy-policy/index.html', 'dist/terms/index.html'];
const PERSONAL = /[A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|outlook|icloud|aol|proton(mail)?|live|me)\.[a-z]+/i;
const SECRET = /(ghp_[A-Za-z0-9]{20,}|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|api[_-]?token\s*[:=]|xox[bp]-)/;

for (const r of [...routes.pages, ...routes.redirects]) {
  const f = join(dist, r.path, 'index.html');
  if (!existsSync(f)) errors.push(`missing route ${r.path}`);
}
const cname = existsSync(join(dist, 'CNAME')) ? readFileSync(join(dist, 'CNAME'), 'utf8').trim() : '';
if (production && cname !== 'luminariexpanse.com') errors.push('dist/CNAME must contain luminariexpanse.com');
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!production && !/Disallow: \/\n/.test(robots)) errors.push('robots.txt must disallow everything in preview');
if (production && (!/Allow: \/\n/.test(robots) || /Disallow/.test(robots))) errors.push('robots.txt must allow indexing in production');

for (const f of files) {
  if (!/\.(html|css|js|txt|xml|json|svg)$/.test(f)) continue;
  const t = readFileSync(f, 'utf8');
  if (PERSONAL.test(t)) errors.push(`personal email in ${f}`);
  if (SECRET.test(t)) errors.push(`possible secret in ${f}`);
  if (!f.endsWith('.html')) continue;
  if (t.includes('__LXBASE__') || t.includes('<!--LX_ROBOTS-->')) errors.push(`unreplaced placeholder in ${f}`);
  if (!production && !t.includes('<meta name="robots" content="noindex,nofollow">')) errors.push(`no noindex in ${f}`);
  if (production && /noindex|nofollow/i.test(t)) errors.push(`noindex/nofollow left in ${f}`);
  if (production && t.includes('/luminariexpanse-site')) errors.push(`staging base path left in ${f}`);
  if (t.includes(ALLOWED_EMAIL) && !EMAIL_PAGES.includes(f)) errors.push(`site email outside Privacy/Terms: ${f}`);
  const emails = t.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z.]{2,}/g) || [];
  for (const e0 of emails) { const e = e0.replace(/\.+$/, ''); if (e !== ALLOWED_EMAIL && !/\.(png|jpe?g|webp|svg)$/i.test(e)) errors.push(`unexpected email ${e} in ${f}`); }
  // every same-site reference must exist in the build
  for (const m of t.matchAll(/(?:href|src|action)=["']([^"']+)["']|url\(["']?([^"')]+)["']?\)/g)) {
    let u = (m[1] || m[2]).replace(/&amp;/g, '&');
    if (base ? !u.startsWith(base + '/') : !(u.startsWith('/') && !u.startsWith('//'))) continue;
    let p = decodeURIComponent(u.slice(base.length).split(/[?#]/)[0]);
    let target = join(dist, p);
    if (p.endsWith('/')) target = join(target, 'index.html');
    else if (!existsSync(target) && existsSync(join(target, 'index.html'))) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`broken local link ${u} in ${f}`);
  }
}
for (const p of EMAIL_PAGES) if (!readFileSync(p, 'utf8').includes(ALLOWED_EMAIL)) errors.push(`Privacy/Terms lost the contact email: ${p}`);

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`check-build: ${files.length} files OK (${production ? 'production' : 'preview'})`);
