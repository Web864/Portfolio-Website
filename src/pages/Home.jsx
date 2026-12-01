import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import ProjectGrid from '../components/ProjectGrid';
import { SITE } from '../config/site';

const OFFERS = [
  {
    to: '/services#business-websites',
    title: 'Business websites',
    text: 'Responsive React and Next.js sites with a short path from visit to inquiry.',
  },
  {
    to: '/services#figma-to-code',
    title: 'Figma to code',
    text: 'Approved designs built in React and Tailwind, reviewed in the browser with real content.',
  },
  {
    to: '/services#dashboards-mvps',
    title: 'Dashboards and MVPs',
    text: 'Authentication screens, API integration and a first workflow a pilot customer can finish.',
  },
];

export default function Home() {
  return (
    <div className="space-y-20">
      <Seo path="/" />
      <Hero />

      <section>
        <Reveal>
          <SectionTitle
            title="What I can build for you"
            subtitle="React, Next.js, TypeScript, Tailwind CSS and Supabase, with the details that decide whether a site works."
          />
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-3">
          {OFFERS.map((o, i) => (
            <li key={o.to}>
              <Reveal delay={i * 0.08} className="h-full">
                <Link to={o.to} className="card-link block h-full">
                  <h3 className="text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{o.text}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-primary-600 dark:text-primary-400">
                    Learn more →
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>


      <section>
        <Reveal>
          <SectionTitle title="Selected work" subtitle="A few recent projects with screenshots and source code." />
        </Reveal>
        <ProjectGrid limit={3} />
        <p className="mt-6">
          <Link to="/projects" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            See all projects →
          </Link>
        </p>
      </section>

      <section className="rounded-3xl border border-neutral-200 p-8 text-center dark:border-neutral-800 sm:p-12">
        <h2 className="text-2xl font-bold sm:text-3xl">Have a page that needs to bring in inquiries?</h2>
        <p className="mx-auto mt-3 max-w-xl text-neutral-600 dark:text-neutral-400">
          Send me the page that matters most and what you want visitors to do there.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn-primary">
            Contact me
          </Link>
          <a href={`mailto:${SITE.email}`} className="btn-ghost">
            Email directly
          </a>
        </div>
      </section>
    </div>
  );
}
