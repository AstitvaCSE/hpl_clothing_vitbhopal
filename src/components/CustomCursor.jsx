import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * CustomCursor — Minimal dot + spring-trailing outer ring for desktop fine-pointer devices.
 * Automatically disabled on touch screens and when prefers-reduced-motion is enabled.
 */
export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState('default'); // 'default' | 'pointer' | 'product' | 'text'
  const visibleRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mql = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const syncPointerCapability = () => setEnabled(mql.matches);
    syncPointerCapability();

    mql.addEventListener('change', syncPointerCapability);

    const disableOnTouch = () => setEnabled(false);
    window.addEventListener('touchstart', disableOnTouch, { passive: true, once: true });

    return () => {
      mql.removeEventListener('change', syncPointerCapability);
      window.removeEventListener('touchstart', disableOnTouch);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('hpl-custom-cursor');
      return;
    }

    document.documentElement.classList.add('hpl-custom-cursor');

    const handleMove = (e) => {
      if (e.pointerType === 'touch') {
        setEnabled(false);
        return;
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest('input, textarea, select')) {
        setVariant('text');
      } else if (target.closest('button, [role="button"], a[href]:not([data-cursor="product"]), label')) {
        setVariant('pointer');
      } else if (target.closest('[data-cursor="product"]')) {
        setVariant('product');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('hpl-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible || variant === 'text') return null;

  const isProduct = variant === 'product';
  const isPointer = variant === 'pointer';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Trailing Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          mixBlendMode: isProduct ? 'normal' : 'difference',
        }}
        animate={{
          width: isProduct ? 64 : isPointer ? 44 : 28,
          height: isProduct ? 64 : isPointer ? 44 : 28,
          backgroundColor: isProduct
            ? '#111111'
            : isPointer
              ? 'rgba(255, 255, 255, 0.92)'
              : 'rgba(255, 255, 255, 0)',
          borderWidth: isProduct ? 0 : 1.5,
          borderColor: 'rgba(255, 255, 255, 0.85)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      >
        {isProduct && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-white"
          >
            View
          </motion.span>
        )}
      </motion.div>

      {/* Crisp Inner Dot */}
      {!isProduct && (
        <motion.div
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
          style={{
            x: mouseX,
            y: mouseY,
            mixBlendMode: 'difference',
          }}
          animate={{
            width: isPointer ? 6 : 7,
            height: isPointer ? 6 : 7,
            backgroundColor: '#ffffff',
            opacity: isPointer ? 0 : 1,
          }}
          transition={{ duration: 0.15 }}
        />
      )}
    </div>
  );
}
