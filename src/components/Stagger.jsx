import { createElement } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

// <Stagger> reveals its <StaggerItem> children one after another when scrolled into view.
// `as` is the element to render (div, ul, ol, li, section ...). Static for reduced motion.
export function Stagger({ children, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  if (reduce) return createElement(as, { className, ...rest }, children);
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  if (reduce) return createElement(as, { className, ...rest }, children);
  const Tag = motion[as];
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  );
}
