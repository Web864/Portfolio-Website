import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Reveal from '../components/Reveal';
import Marquee from '../components/Marquee';
import SectionTitle from '../components/SectionTitle';
import ProjectGrid from '../components/ProjectGrid';
import ProductGrid from '../components/products/ProductGrid';
import ProductStats from '../components/products/ProductStats';
import { PRODUCTS_INTRO } from './Products';
import { Stagger, StaggerItem } from '../components/Stagger';
import { SITE, publicPath } from '../config/site';

const TOOLS = [
  'React.js', 'Next.js', 'Laravel', 'PostgreSQL', 'TypeScript', 'JavaScript', 'Tailwind CSS',
  'Supabase', 'API integration', 'Authentication / RLS', 'Git / GitHub', 'shadcn/ui', 'Vite',
  'PWA', 'Capacitor', 'Figma-to-code',
];

const OFFERS = [
  {
    to: '/services#business-websites',
    title: 'Business websites',
    text: 'Responsive React and Next.js sites with a short path from visit to inquiry.',
    icon: '🌐',
  },
  {
    to: '/services#figma-to-code',
    title: 'Figma to code',
    text: 'Approved designs built in React and Tailwind, reviewed in the browser with real content.',
    icon: '🎨',
  },
  {
    to: '/services#dashboards-mvps',
    title: 'Full stack apps and MVPs',
    text: 'Authentication, API integration and a first workflow a pilot customer can finish, on PostgreSQL.',
    icon: '🚀',
  },
];

export default function Home() {
  return (
    <div className="space-y-20">
      <Seo path="/" />
      <Hero />

      <Reveal>
        <Marquee items={TOOLS} />
      </Reveal>

      <section>
        <Reveal>
          <SectionTitle
            title="What I can build for you"
            subtitle="Frontend and full stack work, with the details that decide whether a product feels right."
          />
        </Reveal>
        <Stagger as="ul" className="grid gap-5 md:grid-cols-3">
          {OFFERS.map((o) => (
            <StaggerItem as="li" key={o.to} className="h-full">
              <Link to={o.to} className="card-link group block h-full">
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 dark:bg-primary-900/30"
                  aria-hidden="true"
                >
                  {o.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{o.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{o.text}</p>
                <span className="mt-4 inline-block text-sm font-medium text-primary-600 transition-transform group-hover:translate-x-1 dark:text-primary-400">
                  Learn more →
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section aria-label="Products and ventures">
        <Reveal>
          <SectionTitle title="Products & Ventures" subtitle={PRODUCTS_INTRO} />
        </Reveal>
        <ProductStats />
        <div className="mt-8">
          <ProductGrid limit={3} />
        </div>
        <p className="mt-6">
          <Link to="/products" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            See all 8 products →
          </Link>
        </p>
      </section>

      <section>
        <Reveal>
          <SectionTitle title="Featured projects" subtitle="Live products and apps in development, with screenshots and source code." />
        </Reveal>
        <ProjectGrid limit={3} />
        <p className="mt-6">
          <Link to="/projects" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            See all projects →
          </Link>
        </p>
      </section>

      <Reveal>
        <section className="animated-gradient relative overflow-hidden rounded-3xl p-8 text-center text-white sm:p-12">
          <h2 className="text-fluid-h2 font-bold">Have a page that needs to bring in inquiries?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">{SITE.availability}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition hover:-translate-y-0.5"
            >
              Contact me
            </Link>
            <a
              href={publicPath('/resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Download CV
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
