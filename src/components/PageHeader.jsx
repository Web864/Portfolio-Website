import { motion, useReducedMotion } from 'framer-motion';

// Animated page intro: eyebrow, headline, lead text and a drawing underline.
export default function PageHeader({ eyebrow, title, children, className = 'max-w-3xl' }) {
  const reduce = useReducedMotion();
  const fade = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        };
  return (
    <header className={`relative ${className}`}>
      <motion.p className="eyebrow" {...fade(0)}>
        {eyebrow}
      </motion.p>
      <motion.h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl" {...fade(0.1)}>
        {title}
      </motion.h1>
      {reduce ? (
        <span className="mt-5 block h-1 w-24 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" aria-hidden="true" />
      ) : (
        <motion.span
          aria-hidden="true"
          className="mt-5 block h-1 w-24 origin-left rounded-full bg-gradient-to-r from-primary-500 to-violet-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      {children && (
        <motion.div className="mt-5 text-lg text-neutral-600 dark:text-neutral-300" {...fade(0.25)}>
          {children}
        </motion.div>
      )}
    </header>
  );
}
