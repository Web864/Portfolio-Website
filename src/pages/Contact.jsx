import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ContactLinks from '../components/ContactLinks';
import Reveal from '../components/Reveal';
import { SITE } from '../config/site';

const field =
  'mt-1 w-full rounded-xl border border-neutral-300 bg-white/70 px-4 py-2.5 transition focus:border-primary-500 dark:border-neutral-700 dark:bg-neutral-900/50';

export default function Contact() {
  const reduce = useReducedMotion();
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

  const msg = reduce
    ? {}
    : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 } };

  return (
    <div className="space-y-12">
      <Seo path="/contact" />
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let’s <span className="gradient-text">work together</span>
          </>
        }
      >
        <p>{SITE.availability} Tell me about your project, or send one representative page and your target date.</p>
      </PageHeader>

      <ContactLinks />

      <Reveal>
        <section aria-labelledby="form-title" className="card max-w-xl">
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
            <div role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <motion.p key="sent" className="text-green-700 dark:text-green-400" {...msg}>
                    ✓ Thanks, your message was sent.
                  </motion.p>
                )}
                {status === 'opened' && (
                  <motion.p key="opened" className="text-neutral-600 dark:text-neutral-300" {...msg}>
                    Your email app should have opened with the message ready. If it didn’t, write to{' '}
                    <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="error" className="text-red-700 dark:text-red-400" {...msg}>
                    Something went wrong. Please email{' '}
                    <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </section>
      </Reveal>
    </div>
  );
}
