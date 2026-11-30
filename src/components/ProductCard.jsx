import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatPrice, JERSEY_STYLES } from '@/data/mockData';
import { useCartStore } from '@/store/cartStore';

/**
 * ProductCard — Minimal editorial garment card with 3D tilt/lift hover physics,
 * smooth image zoom, front/back crossfade, and quick-add/quick-view overlay.
 */
export default function ProductCard({ product, index = 0, onQuickView }) {
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const cardRef = useRef(null);

  const [addedFeedback, setAddedFeedback] = useState(false);
  const [showBackOnMobile, setShowBackOnMobile] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 240, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 240, damping: 20 });

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rotateX.set(dy * -5.5);
    rotateY.set(dx * 5.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const teamColor = product.team?.color_hex || '#111111';
  const frontImage =
    product.images?.[0]?.url ||
    `https://placehold.co/600x800/f2f1ec/111111?text=${encodeURIComponent(product.name)}`;
  const backImage = product.images?.[1]?.url;

  const handleQuickAdd = (e, size = 'L') => {
    e.stopPropagation();
    addItem(product, JERSEY_STYLES[0], size, 1, false);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    } else {
      navigate(`/products/${product.slug}`);
    }
  };

  return (
    <motion.article
      layout="position"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 900 }}
      className="group flex flex-col cursor-pointer"
      onClick={() => navigate(`/products/${product.slug}`)}
    >
      <motion.div
        ref={cardRef}
        data-cursor="product"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={prefersReduced ? {} : { y: -6 }}
        style={
          prefersReduced
            ? {}
            : {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="will-change-transform"
      >
        {/* Image Frame */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f2f1ec] border border-[#e5e4df] group-hover:border-[#cfcec7] group-hover:shadow-[0_20px_42px_-18px_rgba(17,17,17,0.16)] transition-all duration-300">
          {/* Front */}
          <img
            src={frontImage}
            alt={`${product.name} Front`}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              showBackOnMobile
                ? 'opacity-0 scale-105'
                : backImage
                  ? 'group-hover:opacity-0 group-hover:scale-105'
                  : 'group-hover:scale-105'
            }`}
          />

          {/* Back on hover or toggle */}
          {backImage && (
            <img
              src={backImage}
              alt={`${product.name} Back`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                showBackOnMobile
                  ? 'opacity-100 scale-105'
                  : 'opacity-0 group-hover:opacity-100 group-hover:scale-105'
              }`}
            />
          )}

          {/* Top Row: Team Accent Dot */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/92 backdrop-blur-xs border border-[#e5e4df] text-[10px] uppercase tracking-[0.14em] font-medium text-[#111111]">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: teamColor }}
              />
              {product.team?.name || 'HPL'}
            </span>

            {backImage && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBackOnMobile((v) => !v);
                }}
                className="pointer-events-auto sm:hidden px-2 py-1 bg-white/92 border border-[#e5e4df] text-[9px] uppercase tracking-[0.14em] font-medium text-[#111111]"
              >
                {showBackOnMobile ? 'Front' : 'Back'}
              </button>
            )}
          </div>

          {/* Desktop Hover Overlay: Quick Add & Quick View */}
          <div
            className="hidden sm:flex absolute inset-x-3 bottom-3 z-20 flex-col gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-2 gap-1.5 bg-white/95 backdrop-blur-md p-1.5 border border-[#e5e4df] shadow-lg">
              <button
                type="button"
                onClick={(e) => handleQuickAdd(e, 'L')}
                className="py-2 px-2 bg-[#111111] text-white text-[10px] uppercase tracking-[0.14em] font-medium hover:bg-[#2c2c2a] transition-colors"
              >
                {addedFeedback ? 'Added ✓' : '+ Quick Add'}
              </button>
              <button
                type="button"
                onClick={handleQuickView}
                className="py-2 px-2 bg-white text-[#111111] border border-[#e5e4df] text-[10px] uppercase tracking-[0.14em] font-medium hover:border-[#111111] transition-colors"
              >
                Quick View
              </button>
            </div>
          </div>
        </div>

        {/* Product Metadata */}
        <div className="pt-3.5 pb-1 space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-medium text-[#111111] group-hover:underline underline-offset-4 truncate">
              {product.name}
            </h3>
            <span className="text-sm font-medium text-[#111111] whitespace-nowrap">
              {formatPrice(product.price)}
            </span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#8a8a84]">
            <span>3 Cuts · S–3XL</span>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={(e) => handleQuickAdd(e, 'L')}
                className="text-[10px] uppercase tracking-[0.14em] font-medium text-[#111111] underline underline-offset-4"
              >
                {addedFeedback ? 'Added ✓' : '+ Add'}
              </button>
              {onQuickView && (
                <button
                  type="button"
                  onClick={handleQuickView}
                  className="text-[10px] uppercase tracking-[0.14em] font-medium text-[#52524e]"
                >
                  View
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
