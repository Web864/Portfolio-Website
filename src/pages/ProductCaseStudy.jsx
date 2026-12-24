import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo, { canonicalFor } from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import StatusBadge from '../components/products/StatusBadge';
import NotFound from './NotFound';
import { findProduct } from '../data/products';
import { SITE } from '../config/site';

const NV = 'Not verified';

function Section({ id, title, children }) {
  return (
    <Reveal>
      <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
        <h2 id={`${id}-h`} className="text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
        <div className="mt-3 space-y-3 text-neutral-700 dark:text-neutral-300">{children}</div>
      </section>
    </Reveal>
  );
}

const List = ({ items, empty = NV }) =>
  items && items.length > 0 ? (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  ) : (
    <p className="italic text-neutral-500 dark:text-neutral-400">{empty}</p>
  );

export default function ProductCaseStudy() {
  const { slug } = useParams();
  const p = findProduct(slug);
  if (!p) return <NotFound />;

  const path = `/products/${p.slug}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    description: p.tagline,
    applicationCategory: p.category,
    creator: { '@type': 'Person', name: SITE.name },
    url: canonicalFor(path),
    ...(p.liveUrl ? { sameAs: [p.liveUrl] } : {}),
  };

  return (
    <article className="space-y-12">
      <Seo path={path} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Helmet>

      <p className="text-sm">
        <Link to="/products" className="text-primary-600 hover:underline dark:text-primary-400">
          ← All products
        </Link>
      </p>

      <PageHeader
        eyebrow={`Case study · ${p.category}`}
        title={p.name}
        className="max-w-3xl"
      >
        <p>{p.tagline}</p>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={p.status} />
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2">
            {p.liveLabel || 'Open live product'}
          </a>
        )}
      </div>

      <Section id="overview" title="Overview">
        <p>{p.overview}</p>
      </Section>
      <Section id="problem" title="Problem statement">
        <p>{p.problem}</p>
      </Section>
      <Section id="customers" title="Target customers">
        <p>{p.audience}</p>
      </Section>
      <Section id="solution" title="Solution">
        <p>{p.solution}</p>
      </Section>
      <Section id="implemented" title="Implemented features">
        <List items={p.implemented} />
      </Section>
      <Section id="planned" title="Planned features">
        <List items={p.planned} empty="None documented yet." />
      </Section>
      <Section id="screenshots" title="Screenshots">
        {p.image ? (
          <img
            src={p.image}
            alt={p.imageAlt}
            loading="lazy"
            decoding="async"
            className="w-full max-w-3xl rounded-2xl border border-neutral-200 dark:border-neutral-800"
          />
        ) : (
          <p className="italic text-neutral-500 dark:text-neutral-400">
            Sanitised screenshots are not available yet. Only images without customer data are published.
          </p>
        )}
      </Section>
      <Section id="tech-stack" title="Tech stack">
        {p.stack.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {p.stack.map((t) => (
              <li key={t} className="rounded-full bg-neutral-100 px-3 py-1 text-sm dark:bg-neutral-800">
                {t}
              </li>
            ))}
          </ul>
        ) : (
          <p className="italic text-neutral-500 dark:text-neutral-400">{NV}</p>
        )}
      </Section>
      <Section id="architecture" title="Architecture overview">
        <p>{p.architecture}</p>
      </Section>
      <Section id="challenges" title="Technical challenges and solutions">
        {p.challenges.length > 0 ? (
          <ul className="space-y-3">
            {p.challenges.map((c) => (
              <li key={c.problem} className="card">
                <p className="font-semibold">{c.problem}</p>
                <p className="mt-1 text-sm">{c.solution}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="italic text-neutral-500 dark:text-neutral-400">{NV}</p>
        )}
      </Section>
      <Section id="role" title="My role">
        <p>Founder, product designer and full-stack developer: from product definition through to implementation and testing.</p>
      </Section>
      <Section id="business-model" title="Business model">
        <p>{p.businessModel}</p>
      </Section>
      <Section id="status" title="Current status">
        <p>
          <StatusBadge status={p.status} className="mr-2" />
          {p.statusNote}
        </p>
        {p.platforms.length > 0 && <p>Platforms: {p.platforms.join(', ')}. {p.platformNote}</p>}
        {p.platforms.length === 0 && p.platformNote && <p>{p.platformNote}</p>}
      </Section>
      <Section id="roadmap" title="Roadmap">
        <List items={p.roadmap} />
      </Section>
      <Section id="links" title="Live link or download">
        {p.liveUrl ? (
          <p>
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2">
              {p.liveLabel || 'Open live product'}
            </a>
          </p>
        ) : (
          <p className="italic text-neutral-500 dark:text-neutral-400">
            No approved public link yet. Get in touch for a private walkthrough.
          </p>
        )}
        <p>
          <Link to="/contact" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            Contact me about {p.name} →
          </Link>
        </p>
      </Section>
    </article>
  );
}
