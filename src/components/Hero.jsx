import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { SITE } from '../config/site';

// The signature visual shows how a project runs, from confirmed brief to a form
// that reaches the inbox. It mirrors the process described on the Services page.
const STEPS = [
  { title: 'Brief confirmed', detail: 'Repeat the request back, agree what the first screen must do' },
  { title: 'Layout and states', detail: 'Mobile layout, errors, loading and empty states' },
  { title: 'React + Tailwind build', detail: 'Reviewed in the browser with real content' },
  { title: 'Verified on a phone', detail: 'Submit, deliver, reply: tested end to end' },
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setCompleted((c) => (c + 1) % (STEPS.length + 2)), 1500);
    return () => clearInterval(id);
  }, [reduce]);

  // Reduced motion: show the finished state, no timers, no pulsing.
  const done = reduce ? STEPS.length : Math.min(completed, STEPS.length);

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-12 dark:border-neutral-800 dark:bg-neutral-900/40 sm:px-10 lg:py-16">
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-blob -left-16 -top-20 -z-10 h-72 w-72 bg-primary-500" aria-hidden="true" />
      <div className="hero-blob -bottom-24 right-0 -z-10 h-80 w-80 bg-violet-500" style={{ animationDelay: '-6s' }} aria-hidden="true" />

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">{SITE.role}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Websites that turn visitors into <span className="gradient-text">real inquiries.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-neutral-600 dark:text-neutral-300">
            I’m {SITE.name}. I build responsive React and Next.js business sites, SaaS dashboards and MVP
            interfaces, from a Figma handoff to a form that actually reaches your inbox.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn-primary">
              Start a project
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/projects" className="btn-ghost">
              See my work
            </Link>
          </div>
          <p className="mt-5 text-sm text-neutral-500 dark:text-neutral-400">
            Or write directly:{' '}
            <a href={`mailto:${SITE.email}`} className="font-medium text-primary-600 underline-offset-4 hover:underline dark:text-primary-400">
              {SITE.email}
            </a>
          </p>
        </div>

        <div
          role="img"
          aria-label="Illustration of the project workflow: brief confirmed, layout and states, React and Tailwind build, verified on a phone."
          className="mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-primary-900/10 dark:border-neutral-700 dark:bg-neutral-900">
            <div className="flex items-center gap-2 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 truncate rounded-md bg-neutral-100 px-3 py-1 text-xs text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                your-site.com/contact
              </span>
            </div>
            <ol className="space-y-1 p-4">
              {STEPS.map((s, i) => {
                const isDone = i < done;
                const isCurrent = !reduce && i === done;
                return (
                  <li key={s.title} className="flex h-[58px] items-center gap-3 rounded-xl px-2">
                    <span
                      className={`step-dot flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                        isDone
                          ? 'border-primary-500 bg-primary-500 text-white'
                          : isCurrent
                          ? 'step-pulse border-primary-500 text-primary-500'
                          : 'border-neutral-300 text-transparent dark:border-neutral-700'
                      }`}
                    >
                      <Check />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{s.title}</span>
                      <span className="block truncate text-xs text-neutral-500 dark:text-neutral-400">{s.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
              <div
                className={`flex h-12 items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors duration-500 ${
                  done === STEPS.length
                    ? 'bg-green-50 text-green-700 dark:bg-green-900/25 dark:text-green-300'
                    : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                }`}
              >
                <span>{done === STEPS.length ? 'Inquiry received in the right inbox' : 'Waiting for the first inquiry…'}</span>
                <span aria-hidden="true">{done === STEPS.length ? '✓' : '…'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
