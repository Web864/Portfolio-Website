import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import HomeImg from '../Images/Home.jpeg';
import { SITE } from '../config/site';

const SKILLS = [
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'Responsive design'],
  },
  {
    group: 'Data and integration',
    items: ['Supabase', 'PostgreSQL', 'API integration', 'MySQL / PHP (basic)', 'Git & GitHub'],
  },
  {
    group: 'IT and operations',
    items: ['Technical support', 'Computer networking', 'Hardware & software installation', 'MS Office & documentation'],
  },
];

const EXPERIENCE = [
  {
    role: 'IT & Technical Support',
    org: 'The Logic School System, Khurrianwala',
    when: '16-12-2022 – Present',
    points: [
      'Installed and configured hardware and software.',
      'Managed system upgrades and troubleshooting.',
      'Maintained office records and documentation.',
      'Provided tech support and training to staff.',
      'Handled printing, composing and IT maintenance.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    org: 'Independent',
    when: '2023 – 2024',
    points: [
      'Developed portfolio websites for small businesses and startups.',
      'Customized WordPress themes and plugins.',
      'Delivered responsive, SEO-optimized designs.',
    ],
  },
  {
    role: 'Web Development Intern',
    org: 'Technotch',
    when: '3 months',
    points: [
      'Built dynamic web apps using HTML, CSS, MySQL and PHP.',
      'Worked on front-end interfaces and data-driven pages.',
      'Gained hands-on experience in development and deployment.',
    ],
  },
];

export default function About() {
  return (
    <div className="space-y-16">
      <Seo path="/about" />

      <header className="grid items-center gap-10 md:grid-cols-[1fr_280px]">
        <div>
          <p className="eyebrow">About</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Hi, I’m <span className="gradient-text">{SITE.name}</span>
          </h1>
          <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
            I’m a Computer Science graduate and frontend developer in {SITE.location}, building responsive websites,
            dashboards and MVP interfaces with React, Next.js, TypeScript, Tailwind CSS and Supabase. An IT
            coordination background taught me to listen first and test things end to end.
          </p>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            My work on NutriAI, an AI-assisted nutrition app, covered the web application interface, authentication and
            data integration with React, TypeScript and Supabase. I also work on{' '}
            <Link to="/projects" className="font-medium text-primary-600 hover:underline dark:text-primary-400">ProspectAI</Link>
            , a prospecting product. I completed a Soft Skills Training Program through Career Institute and received a
            Certificate of Participation from the Pakistan Software Export Board (PSEB).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              Work with me
            </Link>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <img
          src={HomeImg}
          alt={`Portrait of ${SITE.name}`}
          width="280"
          height="280"
          className="mx-auto h-64 w-64 rounded-3xl object-cover shadow-xl md:h-[280px] md:w-[280px]"
        />
      </header>

      <section aria-labelledby="skills">
        <h2 id="skills" className="text-2xl font-bold sm:text-3xl">Skills</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SKILLS.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.08}>
              <div className="card h-full">
                <h3 className="font-semibold">{g.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs dark:bg-neutral-800">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience" className="text-2xl font-bold sm:text-3xl">Experience</h2>
        <ol className="mt-6 space-y-5 border-l-2 border-primary-200 pl-6 dark:border-primary-900">
          {EXPERIENCE.map((e) => (
            <li key={e.role} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary-500" aria-hidden="true" />
              <h3 className="font-semibold">
                {e.role} <span className="font-normal text-neutral-500 dark:text-neutral-400">· {e.org}</span>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{e.when}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
