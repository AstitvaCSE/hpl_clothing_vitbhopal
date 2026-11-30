import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SLIDES = [
  {
    index: '01',
    eyebrow: 'VIT Bhopal · Official Merchandise',
    title: 'HPL CLOTHING',
    subtitle: 'Seven Houses. One Identity.',
    image: null,
  },
  {
    index: '02',
    eyebrow: 'House Matchday Armor',
    title: 'ARKAVATI LIONS',
    subtitle: 'Engineered for the Field.',
    image: '/images/jerseys/arkavati-lions.png',
  },
  {
    index: '03',
    eyebrow: 'Three Athletic Silhouettes',
    title: 'KABINI LYNX',
    subtitle: 'Collared · Crew · Sleeveless.',
    image: '/images/jerseys/kabini-lynx.png',
  },
  {
    index: '04',
    eyebrow: 'Official League Archive',
    title: 'WEAR YOUR TEAM',
    subtitle: 'Own Every Matchday.',
    image: '/images/jerseys/orsang-leopards.png',
  },
];

/**
 * IntroPreloader — Full-screen editorial slideshow followed by a split-curtain reveal.
 * Runs on every full page load or refresh (no session/localStorage skip).
 */
export default function IntroPreloader({ onRevealStart, onComplete }) {
  const prefersReduced = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [phase, setPhase] = useState('slideshow'); // 'slideshow' | 'curtain' | 'done'

  useEffect(() => {
    if (phase === 'done') return;

    const prevOverflow = document.body.style.overflow;
    if (phase === 'slideshow') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = prevOverflow || '';
    }

    return () => {
      document.body.style.overflow = prevOverflow || '';
    };
  }, [phase]);

  useEffect(() => {
    if (prefersReduced) {
      const t1 = setTimeout(() => {
        setPhase('curtain');
        onRevealStart?.();
      }, 280);
      const t2 = setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 650);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    const slideInterval = setInterval(() => {
      setSlideIndex((prev) => (prev < SLIDES.length - 1 ? prev + 1 : prev));
    }, 560);

    const curtainTimer = setTimeout(() => {
      clearInterval(slideInterval);
      setPhase('curtain');
      onRevealStart?.();
    }, 2280);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 3060);

    return () => {
      clearInterval(slideInterval);
      clearTimeout(curtainTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReduced, onRevealStart, onComplete]);

  const handleSkip = () => {
    setPhase('curtain');
    onRevealStart?.();
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 680);
  };

  if (phase === 'done') return null;

  const activeSlide = SLIDES[slideIndex];
  const isCurtainOpen = phase === 'curtain';

  return (
    <div
      role="status"
      aria-label="Loading HPL Clothing"
      className={`fixed inset-0 z-[9000] overflow-hidden ${
        isCurtainOpen ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Top Split Curtain */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#111111]"
        initial={{ y: 0 }}
        animate={{ y: isCurtainOpen ? '-100%' : 0 }}
        transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Bottom Split Curtain */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#111111]"
        initial={{ y: 0 }}
        animate={{ y: isCurtainOpen ? '100%' : 0 }}
        transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Center Editorial Slideshow Stage */}
      <motion.div
        className="relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-12 py-8 text-[#faf9f6]"
        animate={{ opacity: isCurtainOpen ? 0 : 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        {/* Top Bar: Progress & Skip */}
        <div className="space-y-4">
          <div className="w-full h-[1px] bg-white/15 overflow-hidden">
            <motion.div
              className="h-full bg-[#faf9f6] origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReduced ? 0.25 : 2.25, ease: 'linear' }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-white/60">
            <span>HPL Clothing · VIT Bhopal</span>
            <div className="flex items-center gap-5">
              <span className="font-mono">
                {activeSlide.index} / 0{SLIDES.length}
              </span>
              <button
                type="button"
                onClick={handleSkip}
                className="text-white/75 hover:text-white transition-colors uppercase tracking-[0.2em]"
              >
                Skip →
              </button>
            </div>
          </div>
        </div>

        {/* Slideshow Center Frame */}
        <div className="my-auto flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.index}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              {activeSlide.image ? (
                <div className="w-44 sm:w-56 aspect-[3/4] mb-7 overflow-hidden border border-white/15 bg-[#1b1b19] shadow-2xl">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-20 h-20 mb-7 border border-white/20 bg-white/5 flex items-center justify-center p-3">
                  <img
                    src="/images/hpl_logo.png"
                    alt="HPL Crest"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              <p className="text-[10px] uppercase tracking-[0.26em] text-white/55 mb-2.5">
                {activeSlide.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.025em] text-[#faf9f6]">
                {activeSlide.title}
              </h2>
              <p className="text-xs sm:text-sm text-white/65 tracking-[0.12em] uppercase mt-3">
                {activeSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Caption */}
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/45 border-t border-white/10 pt-4">
          <span>Official Matchday Kits</span>
          <span>7 Houses · 3 Cuts</span>
        </div>
      </motion.div>
    </div>
  );
}
