import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { publicPath } from '../config/site';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const navLink = ({ isActive }) =>
  `rounded-md px-1 py-1 text-sm transition-colors ${
    isActive
      ? 'font-semibold text-primary-600 dark:text-primary-400'
      : 'text-neutral-600 hover:text-primary-600 dark:text-neutral-300 dark:hover:text-primary-400'
  }`;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location.pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/80 backdrop-blur dark:border-neutral-900 dark:bg-ink/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-bold" aria-label="Rabia Naz, home">
          Rabia<span className="text-primary-600 dark:text-primary-400"> Naz</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={navLink}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={publicPath('/resume.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-neutral-200 px-3.5 py-2 text-sm font-medium transition hover:border-primary-500 hover:text-primary-600 dark:border-neutral-800 dark:hover:border-primary-400 sm:inline-flex"
          >
            CV
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="rounded-lg p-2 md:hidden"
            onClick={() => setIsOpen((o) => !o)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-ink md:hidden"
        >
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={(s) => `${navLink(s)} py-2.5 text-base`}>
              {n.label}
            </NavLink>
          ))}
          <a
            href={publicPath('/resume.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 text-base text-neutral-600 dark:text-neutral-300"
          >
            CV
          </a>
        </nav>
      )}
    </header>
  );
}
