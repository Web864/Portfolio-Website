import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const SERVICES = [
  {
    id: 'business-websites',
    title: 'Business websites and redesigns',
    text: 'I scope the path that matters first: one clear service page, a short form, a readable confirmation and reliable delivery to the right inbox. Built with React or Next.js and tested on a phone.',
    points: ['Responsive layouts', 'Contact and quote forms', 'Website improvements and maintenance'],
  },
  {
    id: 'figma-to-code',
    title: 'Figma to code',
    text: 'I ask for the mobile layout, component states and realistic content, document any open assumptions, then build a representative page and review it in the browser with the designer before repeating the pattern.',
    points: ['React and Tailwind CSS', 'Component states and focus behavior', 'Agency subcontracting'],
  },
  {
    id: 'dashboards-mvps',
    title: 'SaaS dashboards and MVP frontends',
    text: 'I agree what a pilot customer should finish on day one, then build that workflow first: authentication interfaces, API integration and the screens around it. Reporting can wait.',
    points: ['React, Next.js, TypeScript', 'Supabase and PostgreSQL', 'API integration and debugging'],
  },
  {
    id: 'wordpress',
    title: 'WordPress updates and maintenance',
    text: 'Content and layout updates, fixes and ongoing upkeep for existing WordPress sites.',
    points: ['Website updates', 'Fixes and improvements'],
  },
  {
    id: 'it-support',
    title: 'Remote IT and digital assistance',
    text: 'Everyday technical help for small businesses, remote teams and educators, drawing on an IT coordination background.',
    points: ['Software troubleshooting and remote guidance', 'Microsoft Office support', 'Documentation and file organization'],
  },
  {
    id: 'training',
    title: 'Computer and coding instruction',
    text: 'Beginner-friendly, practical online sessions based on the student’s needs.',
    points: ['HTML, CSS and JavaScript', 'Introduction to React', 'Word, Excel and PowerPoint'],
  },
];

const PROCESS = [
  ['Confirm the brief', 'I repeat the request in my own words and ask you to confirm it before building.'],
  ['Define the first workflow', 'We agree example data, the success state and one real failure case.'],
  ['Build and review', 'Components are built in React and Tailwind and reviewed in the browser.'],
  ['Verify end to end', 'Forms are tested on a phone, down to where the inquiry lands.'],
];

export default function Services() {
  return (
    <div className="space-y-16">
      <Seo path="/services" />
      <header className="max-w-3xl">
        <p className="eyebrow">Services</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          React and Next.js development for <span className="gradient-text">startups, agencies and small businesses</span>
        </h1>
        <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
          Remote and freelance work, from Figma handoff to a working frontend. Pick a service below or{' '}
          <Link to="/contact" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            tell me what you need
          </Link>
          .
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-neutral-200 px-3 py-1.5 text-sm transition hover:border-primary-500 hover:text-primary-600 dark:border-neutral-800 dark:hover:border-primary-400"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 2) * 0.08}>
            <section id={s.id} className="card h-full scroll-mt-24">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{s.text}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-primary-500" aria-hidden="true">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      <section>
        <SectionTitle title="How a project runs" subtitle="A short process that surfaces open questions before they become rework." />
        <ol className="grid gap-4 md:grid-cols-4">
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="card">
              <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">0{i + 1}</span>
              <h3 className="mt-1 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-neutral-200 p-8 text-center dark:border-neutral-800">
        <h2 className="text-2xl font-bold">Not sure which fits?</h2>
        <p className="mx-auto mt-2 max-w-xl text-neutral-600 dark:text-neutral-400">
          Send one representative screen or page and your target date. I’ll tell you what I’d build first.
        </p>
        <Link to="/contact" className="btn-primary mt-6">
          Contact me
        </Link>
      </section>
    </div>
  );
}
