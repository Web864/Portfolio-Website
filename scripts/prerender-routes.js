/* eslint-disable */
// Runs after `react-scripts build` (npm "postbuild").
// GitHub Pages cannot rewrite unknown paths to index.html, so this writes one HTML file per
// public route (build/services/index.html, ...) with that page's own title, description,
// canonical and social tags. Each route then works when opened directly or refreshed, and
// crawlers see unique metadata without running JavaScript. It also writes build/404.html.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, process.env.BUILD_DIR || 'build');
const routes = require('../src/config/routes.json');
const SITE_URL = require('../package.json').homepage.replace(/\/$/, '');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const urlFor = (p) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}/`);

function setMeta(html, attr, name, value) {
  const re = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`Missing <meta ${attr}="${name}"> in build/index.html`);
  return html.replace(re, (m, a, b) => a + esc(value) + b);
}

function render(tpl, route) {
  const url = urlFor(route.path);
  let html = tpl;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(route.title)}</title>`);
  html = setMeta(html, 'name', 'description', route.description);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', route.title);
  html = setMeta(html, 'name', 'twitter:description', route.description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, (m, a, b) => a + url + b);
  if (route.path !== '/') {
    // The Person schema describes the site owner on the home page only.
    html = html.replace(/<script[^>]*id="ld-person"[^>]*>[\s\S]*?<\/script>/, '');
  }
  return html;
}

const indexPath = path.join(buildDir, 'index.html');
if (!fs.existsSync(indexPath)) throw new Error(`${indexPath} not found. Run "react-scripts build" first.`);
const template = fs.readFileSync(indexPath, 'utf8');

fs.writeFileSync(indexPath, render(template, routes.find((r) => r.path === '/')));
for (const route of routes.filter((r) => r.path !== '/')) {
  const dir = path.join(buildDir, route.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(template, route));
}

// 404 page: the app shows its NotFound view; keep it out of search results.
const notFound = render(template, {
  path: '/',
  title: 'Page not found | Rabia Naz',
  description: 'This page does not exist.',
})
  .replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, nofollow"')
  .replace(/<script[^>]*id="ld-person"[^>]*>[\s\S]*?<\/script>/, '');
fs.writeFileSync(path.join(buildDir, '404.html'), notFound);

console.log(`prerender-routes: wrote ${routes.length} route pages + 404.html in ${buildDir}`);
