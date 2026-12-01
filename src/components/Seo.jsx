import { Helmet } from 'react-helmet-async';
import routes from '../config/routes.json';
import { SITE } from '../config/site';

export const canonicalFor = (path) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}/`);

// Unique title, description, canonical and social tags per page.
// Static copies of these tags are also written at build time (scripts/prerender-routes.js).
export default function Seo({ path, title, description, noindex = false }) {
  const meta = routes.find((r) => r.path === path) || {};
  const t = title || meta.title;
  const d = description || meta.description;
  const url = canonicalFor(path);
  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={d} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={d} />
    </Helmet>
  );
}
