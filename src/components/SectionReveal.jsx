import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * SectionReveal — Smooth scroll-reveal animation with exponential editorial easing.
 */
export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const prefersReduced = useReducedMotion();

  const offsets = {
    up: { y: 26 },
    down: { y: -26 },
    left: { x: 26 },
    right: { x: -26 },
  };

  if (prefersReduced) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
