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

// The original one-page CV is a flattened image. Add selectable link labels
// and PDF link annotations to the published copy without re-encoding the page.
// Only this exact PDF has these coordinates and object numbers. Any new CV
// passes through unchanged, so this function can be removed when it is replaced.
function linkResume(file) {
  if (!fs.existsSync(file)) return;
  const pdf = fs.readFileSync(file);
  const digest = require('crypto').createHash('sha256').update(pdf).digest('hex');
  if (digest !== '263ac7912e76c67b15c115bfe555ba07b5e3d4ebd564ff73f02e544bcf41247f') return;

  const github = 'github.com/Web864';
  const nutrition = 'nutriai-cyan.vercel.app';
  const learning = 'little-genius-adventure-2213to.v2.appdeploy.ai';
  const business = 'small-business-command-center-1enijh.v2.appdeploy.ai';
  const height = 841.5176;
  const drawing = ['q'];
  const annotations = [];
  function link(url, x, top, right, bottom) {
    const rect = [x, height - bottom, right, height - top].map(n => n.toFixed(2)).join(' ');
    annotations.push(`<< /Type /Annot /Subtype /Link /Rect [${rect}] /Border [0 0 0] /A << /S /URI /URI (${url}) >> >>`);
  }
  function label(text, x, baseline, size, width) {
    const y = (height - baseline).toFixed(2);
    drawing.push(`BT /Bold ${size} Tf ${x} ${y} Td (${text}) Tj ET`);
    drawing.push(`0.45 w ${x} ${y - 1.5} m ${x + width} ${y - 1.5} l S`);
  }
  drawing.push('0.93 0.95 0.97 rg 38 565.5 143 16 re f');
  drawing.push('0.10 0.20 0.25 rg 0.10 0.20 0.25 RG');
  label(github, 40, 270.8, 9.35, 88.3);
  link('https://' + github, 16, 258, 131, 275);
  link('https://www.linkedin.com/in/rabia-naz-frontend', 16, 230, 168, 253);
  drawing.push('0.07 0.40 0.36 rg 0.07 0.40 0.36 RG');
  label('Portfolio', 139, 270.8, 9.4, 38.6);
  link(SITE_URL + '/', 136, 258, 181, 275);

  // Coordinates in points, measured from the top-left of the original CV.
  for (const [host, x, baseline, size, width, cover] of [
    [nutrition, 289, 578.6, 9.75, 106.2, 111],
    [learning, 288, 665.1, 9.8, 215.7, 226],
    [business, 286, 750.4, 9.3, 247.6, 296],
  ]) {
    drawing.push(`0.95 0.955 0.965 rg ${x - 1} ${height - baseline - 4} ${cover} 14 re f`);
    drawing.push('0.07 0.40 0.36 rg');
    label(host, x, baseline, size, width);
    link('https://' + host + '/', 247, baseline - 11, x + width + 2, baseline + 4);
  }
  drawing.push('Q');
  const stream = drawing.join('\n') + '\n';
  // PDF incremental update. Reuse the original catalog, page tree and image.
  const additions = [
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`,
    ...annotations,
  ];
  const refs = annotations.map((_, i) => `${i + 9} 0 R`).join(' ');
  const page = `<< /Type /Page /Parent 4 0 R /MediaBox [0 0 595.44 ${height}]
    /Resources << /XObject << /image 5 0 R >> /Font << /Bold 7 0 R >> >>
    /Contents [2 0 R 8 0 R] /Annots [${refs}] >>`;
  let update = '\n';
  function writeObject(id, value) {
    const offset = pdf.length + Buffer.byteLength(update);
    update += `${id} 0 obj\n${value}\nendobj\n`;
    return String(offset).padStart(10, '0') + ' 00000 n \n';
  }
  const pageRef = writeObject(1, page);
  const entries = additions.map((value, i) => writeObject(i + 7, value)).join('');
  const start = pdf.length + Buffer.byteLength(update);
  update += `xref\n1 1\n${pageRef}7 ${additions.length}\n${entries}`;
  update += `trailer\n<< /Size ${7 + additions.length} /Root 3 0 R /Prev 248790 >>\nstartxref\n${start}\n%%EOF\n`;
  fs.appendFileSync(file, update);
}

linkResume(path.join(buildDir, 'resume.pdf'));
