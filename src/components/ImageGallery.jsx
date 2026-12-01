import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ImageGallery — clean editorial product viewer with front/back switch and thumbnails.
 */
export default function ImageGallery({ images = [], accentTheme = null }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) {
    return (
      <div className="aspect-[3/4] bg-[#f2f1ec] border border-[#e5e4df] flex items-center justify-center text-[#8a8a84] text-xs uppercase tracking-widest">
        No image
      </div>
    );
  }

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50 && activeIndex < images.length - 1) {
      setActiveIndex((i) => i + 1);
    } else if (info.offset.x > 50 && activeIndex > 0) {
      setActiveIndex((i) => i - 1);
    }
  };

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        className="relative aspect-[3/4] overflow-hidden bg-[#f2f1ec] border transition-colors duration-300"
        style={{
          borderColor: accentTheme ? accentTheme.borderTint : '#e5e4df',
          boxShadow: accentTheme
            ? `0 24px 52px -24px ${accentTheme.glowPrimary}`
            : undefined,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={images[activeIndex]?.url}
            src={images[activeIndex]?.url}
            alt={images[activeIndex]?.label || `Jersey view ${activeIndex + 1}`}
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
          />
        </AnimatePresence>

        {/* Front / Back Switch */}
        {images.length > 1 && (
          <div
            className="absolute bottom-3 right-3 flex items-center bg-white/95 backdrop-blur-xs p-0.5 border z-10"
            style={{
              borderColor: accentTheme ? accentTheme.borderTint : '#e5e4df',
            }}
          >
            {images.map((img, i) => (
              <button
                key={img.id || i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] font-medium transition-colors ${
                  i === activeIndex
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52524e] hover:text-[#111111]'
                }`}
              >
                {i === 0 ? 'Front' : i === 1 ? 'Back' : `View ${i + 1}`}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={img.id || i}
                type="button"
                style={{
                  borderColor: isActive
                    ? accentTheme
                      ? accentTheme.accent
                      : '#111111'
                    : accentTheme
                      ? accentTheme.borderTint
                      : '#e5e4df',
                }}
                className={`relative w-20 sm:w-24 aspect-[3/4] overflow-hidden border transition-all duration-200 bg-[#f2f1ec] ${
                  isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                }`}
                onClick={() => setActiveIndex(i)}
                aria-label={`View ${i === 0 ? 'Front' : 'Back'} side`}
              >
                <img
                  src={img.url}
                  alt={img.label || `Thumbnail ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
