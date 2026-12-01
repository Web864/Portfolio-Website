import { useState } from 'react';
import Seo from '../components/Seo';
import SectionTitle from '../components/SectionTitle';
import ContactLinks from '../components/ContactLinks';
import { SITE } from '../config/site';

const field =
  'mt-1 w-full rounded-xl border border-neutral-300 bg-transparent px-4 py-2.5 dark:border-neutral-700';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | opened | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (SITE.formEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        });
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        setStatus('sent');
      } catch (err) {
        setStatus('error');
      }
      return;
    }

    // No form service configured: open the visitor's email app with the message filled in.
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setStatus('opened');
  }

  return (
    <div className="space-y-12">
      <Seo path="/contact" />
      <SectionTitle
        title="Contact"
        subtitle="Tell me about your project, or send one representative page and your target date. I’ll reply by email."
      />

      <ContactLinks />

      <section aria-labelledby="form-title" className="max-w-xl">
        <h2 id="form-title" className="text-xl font-semibold">Send a message</h2>
        <form className="mt-4 space-y-4" onSubmit={onSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium">Name</label>
            <input id="name" name="name" autoComplete="name" required className={field} />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">Email</label>
            <input id="email" type="email" name="email" autoComplete="email" required className={field} />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows="5" required className={field} />
          </div>
          <button type="submit" className="btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
            {status === 'sent' && <span className="text-green-700 dark:text-green-400">Thanks, your message was sent.</span>}
            {status === 'opened' && (
              <span className="text-neutral-600 dark:text-neutral-300">
                Your email app should have opened with the message ready. If it didn’t, write to{' '}
                <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </span>
            )}
            {status === 'error' && (
              <span className="text-red-700 dark:text-red-400">
                Something went wrong. Please email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
              </span>
            )}
          </p>
        </form>
      </section>
    </div>
  );
}
