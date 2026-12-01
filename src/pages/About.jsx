import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { Stagger, StaggerItem } from '../components/Stagger';
import HomeImg from '../Images/Home.jpeg';
import { SITE, publicPath } from '../config/site';

const SKILLS = [
  {
    group: 'Core skills',
    items: [
      'React.js', 'Next.js', 'Laravel', 'PostgreSQL', 'JavaScript', 'HTML5 / CSS3', 'Tailwind CSS',
      'API integration', 'Authentication / RLS', 'Git / GitHub', 'Responsive UI', 'Debugging',
    ],
  },
  {
    group: 'Tools and technologies',
    items: [
      'TanStack Start', 'React 19', 'TypeScript', 'Supabase', 'shadcn/ui', 'Gemini API', 'PWA',
      'Capacitor', 'Vite', 'Postman', 'Figma-to-code', 'Claude, Codex',
    ],
  },
];

const EXPERIENCE = [
  {
    role: 'Frontend Developer',
    org: 'Career Institute',
    when: 'Jan 2026 – Present',
    points: [
      'Build responsive interfaces with HTML, CSS, Tailwind CSS and JavaScript.',
      'Convert Figma designs into production-ready pages.',
      'Debug UI issues, browser compatibility and performance.',
    ],
  },
  {
    role: 'WordPress Intern',
    org: 'GAO Tek Inc.',
    when: '',
    points: ['Customized themes and plugins; managed pages, posts and content.'],
  },
  {
    role: 'Web Development Intern',
    org: 'Technotch',
    when: '',
    points: ['Built data-driven pages with HTML, CSS, PHP and MySQL; supported deployment.'],
  },
  {
    role: 'IT Coordinator',
    org: 'The Logic School System, Khurrianwala',
    when: 'Dec 2022 – Aug 2025',
    points: ['IT support, systems configuration, hardware and software troubleshooting, and documentation.'],
  },
];

const EDUCATION = [
  ['BSCS', 'Government College University Faisalabad', '2022–2024'],
  ['ADA', 'Government College University Faisalabad', '2020–2022'],
];

export default function About() {
  const reduce = useReducedMotion();
  return (
    <div className="space-y-16">
      <Seo path="/about" />

      <div className="grid items-center gap-10 md:grid-cols-[1fr_280px]">
        <PageHeader
          className="max-w-none"
          eyebrow="About"
          title={
            <>
              Hi, I’m <span className="gradient-text">{SITE.name}</span>
            </>
          }
        >
          <p>
            Frontend / Full Stack Developer with hands-on experience building responsive web applications using
            React.js, Next.js, Laravel and PostgreSQL. I’ve built real projects including NutriAI, Little Genius and
            a small-business management app, with a strong focus on clean UI, API integration, authentication,
            debugging and practical product development.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-base">
            <Link to="/contact" className="btn-primary">
              Work with me
            </Link>
            <a href={publicPath('/resume.pdf')} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Download CV
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              LinkedIn ↗
            </a>
          </div>
        </PageHeader>

        <motion.div
          className="relative mx-auto"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.9, rotate: -3 },
                animate: { opacity: 1, scale: 1, rotate: 0 },
                transition: { duration: 0.7, delay: 0.2, ease: 'easeOut' },
              })}
        >
          <div className="animated-gradient absolute -inset-1.5 rounded-[1.75rem] opacity-70 blur-sm" aria-hidden="true" />
          <img
            src={HomeImg}
            alt={`Portrait of ${SITE.name}`}
            width="280"
            height="280"
            className="relative h-64 w-64 rounded-3xl object-cover shadow-xl md:h-[280px] md:w-[280px]"
          />
        </motion.div>
      </div>

      <section>
        <Reveal>
          <h2 className="text-2xl font-bold sm:text-3xl">Skills</h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-4 md:grid-cols-2">
          {SKILLS.map((g) => (
            <StaggerItem key={g.group} className="h-full">
              <div className="card h-full">
                <h3 className="font-semibold">{g.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs transition hover:-translate-y-0.5 hover:bg-primary-50 hover:text-primary-700 dark:bg-neutral-800 dark:hover:bg-primary-900/30 dark:hover:text-primary-300"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section>
        <Reveal>
          <h2 className="text-2xl font-bold sm:text-3xl">Experience</h2>
        </Reveal>
        <div className="relative mt-6 pl-8">
          {reduce ? (
            <span className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-primary-200 dark:bg-primary-900" aria-hidden="true" />
          ) : (
            <motion.span
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-0.5 origin-top bg-gradient-to-b from-primary-500 to-violet-500"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          )}
          <Stagger as="ol" className="space-y-6">
            {EXPERIENCE.map((e) => (
              <StaggerItem as="li" key={e.role} className="relative">
                <span className="absolute -left-[31px] top-5 h-3.5 w-3.5 rounded-full border-2 border-white bg-primary-500 shadow dark:border-ink" aria-hidden="true" />
                <div className="card-link">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">
                      {e.role} <span className="font-normal text-neutral-500 dark:text-neutral-400">· {e.org}</span>
                    </h3>
                    {e.when && (
                      <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                        {e.when}
                      </span>
                    )}
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section>
        <Reveal>
          <h2 className="text-2xl font-bold sm:text-3xl">Education</h2>
        </Reveal>
        <Stagger as="ul" className="mt-6 grid gap-4 sm:grid-cols-2">
          {EDUCATION.map(([deg, school, years]) => (
            <StaggerItem as="li" key={deg} className="h-full">
              <div className="card-link h-full">
                <p className="font-semibold">{deg}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{school}</p>
                <p className="mt-1 text-sm text-primary-600 dark:text-primary-400">{years}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
          I also completed a Soft Skills Training Program through Career Institute and received a Certificate of
          Participation from the Pakistan Software Export Board (PSEB).
        </p>
      </section>
    </div>
  );
}
