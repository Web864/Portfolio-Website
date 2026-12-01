import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import { Stagger, StaggerItem } from '../components/Stagger';

const SERVICES = [
  {
    id: 'business-websites',
    title: 'Business websites and redesigns',
    icon: '🌐',
    text: 'I scope the path that matters first: one clear service page, a short form, a readable confirmation and reliable delivery to the right inbox. Built with React or Next.js and tested on a phone.',
    points: ['Responsive layouts', 'Contact and quote forms', 'Website improvements and maintenance'],
  },
  {
    id: 'figma-to-code',
    title: 'Figma to code',
    icon: '🎨',
    text: 'I ask for the mobile layout, component states and realistic content, document any open assumptions, then build a representative page and review it in the browser with the designer before repeating the pattern.',
    points: ['React and Tailwind CSS', 'Component states and focus behavior', 'Agency subcontracting'],
  },
  {
    id: 'dashboards-mvps',
    title: 'Full stack apps, dashboards and MVPs',
    icon: '🚀',
    text: 'I agree what a pilot customer should finish on day one, then build that workflow first: authentication, API integration and the screens around it. Reporting can wait.',
    points: ['React, Next.js, Laravel, PostgreSQL', 'Supabase, authentication and Row Level Security', 'API integration and debugging'],
  },
  {
    id: 'wordpress',
    title: 'WordPress updates and maintenance',
    icon: '🧩',
    text: 'Theme and plugin customization, plus pages, posts and content updates for existing WordPress sites.',
    points: ['Themes and plugins', 'Pages, posts and content'],
  },
  {
    id: 'it-support',
    title: 'Remote IT and digital assistance',
    icon: '🛠️',
    text: 'Everyday technical help for small businesses, remote teams and educators, drawing on an IT coordination background.',
    points: ['Software troubleshooting and remote guidance', 'Microsoft Office support', 'Documentation and file organization'],
  },
  {
    id: 'training',
    title: 'Computer and coding instruction',
    icon: '📚',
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
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Frontend and full stack development for <span className="gradient-text">startups, agencies and small businesses</span>
          </>
        }
      >
        <p>
          From Figma handoff to a working product. Pick a service below or{' '}
          <Link to="/contact" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            tell me what you need
          </Link>
          .
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-base">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-neutral-200 bg-white/70 px-3 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-primary-500 hover:text-primary-600 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-primary-400"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <Stagger className="grid gap-6 md:grid-cols-2">
        {SERVICES.map((s) => (
          <StaggerItem key={s.id} className="h-full">
            <section id={s.id} className="card-link h-full scroll-mt-24">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-xl dark:bg-primary-900/30"
                  aria-hidden="true"
                >
                  {s.icon}
                </span>
                <h2 className="text-xl font-semibold">{s.title}</h2>
              </div>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">{s.text}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-primary-500" aria-hidden="true">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          </StaggerItem>
        ))}
      </Stagger>

      <section>
        <Reveal>
          <SectionTitle title="How a project runs" subtitle="A short process that surfaces open questions before they become rework." />
        </Reveal>
        <Stagger as="ol" className="grid gap-4 md:grid-cols-4">
          {PROCESS.map(([t, d], i) => (
            <StaggerItem as="li" key={t} className="h-full">
              <div className="card h-full">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Reveal>
        <section className="animated-gradient rounded-3xl p-8 text-center text-white">
          <h2 className="text-fluid-h2 font-bold">Not sure which fits?</h2>
          <p className="mx-auto mt-2 max-w-xl text-white/90">
            Send one representative screen or page and your target date. I’ll tell you what I’d build first.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition hover:-translate-y-0.5"
          >
            Contact me
          </Link>
        </section>
      </Reveal>
    </div>
  );
}
