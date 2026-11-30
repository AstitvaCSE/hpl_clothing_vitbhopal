import { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '@/hooks/useProducts';
import { useTeams } from '@/hooks/useTeams';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { JERSEY_STYLES } from '@/data/mockData';
import ProductCard from '@/components/ProductCard';
import SectionReveal from '@/components/SectionReveal';
import MagneticButton from '@/components/MagneticButton';
import QuickViewModal from '@/components/QuickViewModal';
import PaymentModal from '@/components/PaymentModal';

const HeroFabric3D = lazy(() => import('@/components/HeroFabric3D'));

export default function Home() {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const { products } = useProducts();
  const { teams } = useTeams();

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [paymentModalState, setPaymentModalState] = useState({
    isOpen: false,
    product: null,
    style: null,
    size: 'L',
  });

  const featuredProducts = products.filter((p) => p.is_bestseller);

  const handleDirectPayment = (product, styleObj, size) => {
    setPaymentModalState({
      isOpen: true,
      product,
      style: styleObj,
      size: size || 'L',
    });
  };

  return (
    <div>
      {/* ====== FULL-BLEED EDITORIAL HERO ====== */}
      <section className="relative border-b border-[#e5e4df] bg-[#faf9f6] overflow-hidden">
        {/* Interactive 3D Flowing Fabric Canvas */}
        <Suspense fallback={null}>
          <HeroFabric3D />
        </Suspense>

        {/* Subtle editorial readability scrim over left text zone */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 24% 48%, rgba(250, 249, 246, 0.92) 20%, rgba(250, 249, 246, 0.45) 68%, rgba(250, 249, 246, 0.05) 100%)',
          }}
        />

        <div className="container-hpl relative z-10 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[72vh]">
            {/* Left: Editorial Copy + Single High-Contrast CTA */}
            <div className="lg:col-span-6 space-y-6 lg:pr-6">
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-[#52524e] font-medium"
              >
                <span className="w-6 h-px bg-[#111111]" />
                <span>VIT Bhopal · Season 03 Archive</span>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl xl:text-7xl font-semibold tracking-[-0.03em] text-[#111111] leading-[1.02]"
              >
                Wear Your Team.
                <br />
                Own The Field.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base text-[#52524e] max-w-md leading-relaxed"
              >
                Official matchday jerseys for all seven Hostel Premier League houses. Tailored in three athletic silhouettes—collared polo, crew-neck, and sleeveless.
              </motion.p>

              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="pt-2"
              >
                <MagneticButton
                  id="hero-shop-cta"
                  variant="primary"
                  onClick={() => navigate('/shop')}
                >
                  <span>Explore Collection</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MagneticButton>
              </motion.div>

              {/* Editorial Specs Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.34 }}
                className="pt-6 border-t border-[#e5e4df] grid grid-cols-3 gap-4 max-w-md text-xs"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8a8a84]">Houses</p>
                  <p className="font-medium text-[#111111] mt-0.5">7 Official Kits</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8a8a84]">Silhouettes</p>
                  <p className="font-medium text-[#111111] mt-0.5">3 Athletic Cuts</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8a8a84]">Flat Price</p>
                  <p className="font-medium text-[#111111] mt-0.5">₹400 · All Sizes</p>
                </div>
              </motion.div>
            </div>

            {/* Right: Full-Bleed Editorial Photography Grid */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4"
            >
              <Link
                to="/products/arkavati-lions-jersey"
                data-cursor="product"
                className="col-span-8 aspect-[3/4] bg-[#f2f1ec] border border-[#e5e4df] overflow-hidden group relative"
              >
                <img
                  src="/images/jerseys/arkavati-lions.png"
                  alt="Arkavati Lions Official Kit"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/92 backdrop-blur-xs border border-[#e5e4df] text-[10px] uppercase tracking-[0.16em] font-medium text-[#111111]">
                  01 · Arkavati Lions
                </div>
              </Link>

              <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
                <Link
                  to="/products/kabini-lynx-jersey"
                  data-cursor="product"
                  className="flex-1 aspect-[3/4] bg-[#f2f1ec] border border-[#e5e4df] overflow-hidden group relative"
                >
                  <img
                    src="/images/jerseys/kabini-lynx.png"
                    alt="Kabini Lynx Official Kit"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
                <Link
                  to="/products/orsang-leopards-jersey"
                  data-cursor="product"
                  className="flex-1 aspect-[3/4] bg-[#f2f1ec] border border-[#e5e4df] overflow-hidden group relative"
                >
                  <img
                    src="/images/jerseys/orsang-leopards.png"
                    alt="Orsang Leopards Official Kit"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== FEATURED COLLECTION GRID ====== */}
      {featuredProducts.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container-hpl">
            <SectionReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#e5e4df]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a84] mb-2">
                    Official Matchday Kits
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                    Season 03 Collection
                  </h2>
                </div>

                <Link
                  to="/shop"
                  className="text-xs uppercase tracking-[0.16em] font-medium text-[#111111] hover:underline underline-offset-4 inline-flex items-center gap-2"
                >
                  <span>View All Kits</span>
                  <span>→</span>
                </Link>
              </div>
            </SectionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {featuredProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ====== SEVEN HOUSES EDITORIAL DIRECTORY ====== */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#e5e4df]">
        <div className="container-hpl">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a84] mb-2">
                  The League
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                  Seven Houses. One Identity.
                </h2>
              </div>
              <Link
                to="/about"
                className="text-xs uppercase tracking-[0.16em] text-[#52524e] hover:text-[#111111] underline underline-offset-4"
              >
                Read League Story
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {teams.map((team, idx) => (
              <SectionReveal key={team.id} delay={idx * 0.04}>
                <Link
                  to={`/teams/${team.slug}`}
                  className="group flex flex-col items-center text-center p-5 bg-[#faf9f6] border border-[#e5e4df] hover:border-[#111111] transition-colors h-full"
                >
                  <div className="w-14 h-14 flex items-center justify-center mb-3">
                    {team.crest_url ? (
                      <img
                        src={team.crest_url}
                        alt={team.name}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-108"
                        loading="lazy"
                      />
                    ) : (
                      <span
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: team.color_hex }}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 mt-auto">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: team.color_hex }}
                    />
                    <span className="text-xs font-medium text-[#111111] group-hover:underline underline-offset-4">
                      {team.name}
                    </span>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====== THREE SILHOUETTES SPECIFICATION ====== */}
      <section className="py-16 sm:py-24">
        <div className="container-hpl">
          <SectionReveal>
            <div className="max-w-xl mb-12">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a84] mb-2">
                Tailored Fit
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] mb-3">
                Three Silhouettes. Flat ₹400.
              </h2>
              <p className="text-sm text-[#52524e] leading-relaxed">
                Every team kit is produced to order across three athletic collar and sleeve cuts—crafted for matchdays and everyday campus wear.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JERSEY_STYLES.map((style, i) => (
              <SectionReveal key={style.id} delay={i * 0.06}>
                <div className="p-7 bg-white border border-[#e5e4df] flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono text-[#8a8a84]">
                        {style.numberStr}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border border-[#e5e4df] text-[#52524e]">
                        {style.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] mb-2">
                      {style.name}
                    </h3>
                    <p className="text-xs text-[#52524e] leading-relaxed mb-6">
                      {style.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#e5e4df] flex items-center justify-between text-[11px] text-[#8a8a84]">
                    <span>{style.collar}</span>
                    <span>{style.sleeves}</span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onProceedToPayment={handleDirectPayment}
      />

      <PaymentModal
        isOpen={paymentModalState.isOpen}
        onClose={() => setPaymentModalState((prev) => ({ ...prev, isOpen: false }))}
        product={paymentModalState.product}
        selectedStyle={paymentModalState.style}
        selectedSize={paymentModalState.size}
      />
    </div>
  );
}
