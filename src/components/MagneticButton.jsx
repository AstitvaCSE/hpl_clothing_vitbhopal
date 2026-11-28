import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * MagneticButton — crisp high-contrast editorial button with subtle cursor follow.
 */
export default function MagneticButton({
  children,
  className = '',
  variant = 'primary',
  onClick,
  id,
  disabled = false,
  type = 'button',
  ...rest
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 22 });
  const springY = useSpring(y, { stiffness: 300, damping: 22 });

  const handleMouseMove = (e) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.18);
    y.set((e.clientY - centerY) * 0.18);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles = `
    relative overflow-hidden font-medium tracking-[0.16em] uppercase
    transition-colors duration-200 inline-flex items-center justify-center
    focus-visible:outline-2 focus-visible:outline-[#111111] focus-visible:outline-offset-2
    disabled:opacity-40 disabled:cursor-not-allowed
  `;

  const variants = {
    primary: 'px-7 py-3.5 text-xs bg-[#111111] text-white hover:bg-[#2c2c2a]',
    secondary: 'px-7 py-3.5 text-xs bg-white text-[#111111] border border-[#111111] hover:bg-[#111111] hover:text-white',
    ghost: 'px-4 py-2 text-xs text-[#52524e] hover:text-[#111111]',
  };

  return (
    <motion.button
      ref={ref}
      id={id}
      type={type}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      style={prefersReduced ? {} : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      whileTap={prefersReduced ? {} : { scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
