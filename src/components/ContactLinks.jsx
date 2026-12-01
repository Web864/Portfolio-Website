import { SITE, telHref, whatsappHref } from '../config/site';

const iconCls = 'h-5 w-5 shrink-0';

const Icons = {
  mail: (
    <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  phone: (
    <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
    </svg>
  ),
  chat: (
    <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" strokeLinejoin="round" />
    </svg>
  ),
  linkedin: (
    <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.84v1.54h.05c.54-1 1.84-2.05 3.8-2.05 4.06 0 4.81 2.67 4.81 6.14V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4V9.75Z" />
    </svg>
  ),
  github: (
    <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  ),
};

// `variant="cards"` is used on the contact page, `variant="inline"` in the footer.
export default function ContactLinks({ variant = 'cards' }) {
  const items = [
    { key: 'mail', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, icon: Icons.mail },
    SITE.phone && { key: 'phone', label: 'Call', value: SITE.phone, href: telHref(), icon: Icons.phone },
    SITE.phone && { key: 'wa', label: 'WhatsApp', value: 'Message on WhatsApp', href: whatsappHref(), icon: Icons.chat, external: true },
    { key: 'li', label: 'LinkedIn', value: 'linkedin.com/in/rabia-naz-frontend', href: SITE.linkedin, icon: Icons.linkedin, external: true },
    { key: 'gh', label: 'GitHub', value: 'github.com/Web864', href: SITE.github, icon: Icons.github, external: true },
  ].filter(Boolean);

  const ext = (i) => (i.external ? { target: '_blank', rel: 'noopener noreferrer' } : {});

  if (variant === 'inline') {
    return (
      <ul className="flex flex-wrap gap-3">
        {items.map((i) => (
          <li key={i.key}>
            <a
              href={i.href}
              {...ext(i)}
              aria-label={`${i.label}: ${i.value}`}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3.5 py-2 text-sm transition hover:border-primary-500 hover:text-primary-600 dark:border-neutral-800 dark:hover:border-primary-400 dark:hover:text-primary-300"
            >
              {i.icon}
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i.key}>
          <a href={i.href} {...ext(i)} className="card-link flex h-full items-start gap-4">
            <span className="mt-0.5 rounded-xl bg-primary-50 p-2.5 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300">
              {i.icon}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{i.label}</span>
              <span className="block break-words text-sm text-neutral-600 dark:text-neutral-400">{i.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
