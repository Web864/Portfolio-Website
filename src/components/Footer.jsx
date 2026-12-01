import { Link } from 'react-router-dom';
import ContactLinks from './ContactLinks';
import { NAV } from './Header';
import { SITE } from '../config/site';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 dark:border-neutral-900">
      <div className="container mx-auto grid gap-8 px-4 py-10 text-sm sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <p className="text-base font-semibold">{SITE.name}</p>
          <p className="mt-1 max-w-sm text-neutral-600 dark:text-neutral-400">
            {SITE.role} based in {SITE.location}. Open to remote and freelance projects.
          </p>
          <nav aria-label="Footer" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="text-neutral-600 hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="mb-3 font-semibold">Get in touch</p>
          <ContactLinks variant="inline" />
        </div>
      </div>
      <div className="container mx-auto px-4 pb-8 text-xs text-neutral-500 dark:text-neutral-400 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {SITE.name}. Built with React and Tailwind CSS.
      </div>
    </footer>
  );
}
