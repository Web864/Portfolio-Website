import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function ProductCard({ product: p }) {
  const initial = p.name.charAt(0);
  return (
    <article className="card-link flex h-full flex-col overflow-hidden !p-0">
      <div className="relative">
        {p.image ? (
          <img
            src={p.image}
            alt={p.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-48 w-full object-cover object-top"
          />
        ) : (
          <div
            className="animated-gradient flex h-48 flex-col items-center justify-center text-white/90"
            role="img"
            aria-label={`${p.name} (screenshot not yet available)`}
          >
            <span className="text-5xl font-bold">{initial}</span>
            <span className="mt-2 text-xs">Screenshot coming soon</span>
          </div>
        )}
        <StatusBadge status={p.status} className="absolute left-3 top-3 shadow" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-lg font-bold text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
          >
            {initial}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-tight">{p.name}</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">{p.category}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">{p.tagline}</p>
        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-semibold">For:</span> {p.audience}
        </p>
        {p.keyFeatures.length > 0 ? (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
            {p.keyFeatures.slice(0, 4).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm italic text-neutral-500 dark:text-neutral-400">Feature list not verified yet.</p>
        )}
        {p.stack.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
            {p.stack.slice(0, 5).map((t) => (
              <li key={t} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs dark:bg-neutral-800">
                {t}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          <Link to={`/products/${p.slug}`} className="btn-primary !px-4 !py-2">
            View Case Study
          </Link>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2">
              {p.liveLabel || 'Live'}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
