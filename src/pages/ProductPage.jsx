import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProduct } from '@/hooks/useProduct';
import { useProducts } from '@/hooks/useProducts';
import { formatPrice, JERSEY_STYLES } from '@/data/mockData';
import { getTeamAmbientTheme, getTeamAmbientThemeByProductSlug } from '@/lib/teamThemes';
import { useCartStore } from '@/store/cartStore';
import ImageGallery from '@/components/ImageGallery';
import SizePicker from '@/components/SizePicker';
import JerseyStylePicker from '@/components/JerseyStylePicker';
import MagneticButton from '@/components/MagneticButton';
import PaymentModal from '@/components/PaymentModal';
import QuickViewModal from '@/components/QuickViewModal';
import ProductCard from '@/components/ProductCard';
import SectionReveal from '@/components/SectionReveal';

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { product, loading } = useProduct(slug);
  const addItem = useCartStore((s) => s.addItem);

  const [selectedStyle, setSelectedStyle] = useState('cricket');
  const [selectedSize, setSelectedSize] = useState('L');
  const [isBagHovered, setIsBagHovered] = useState(false);
  const [paymentModalState, setPaymentModalState] = useState({
    isOpen: false,
    product: null,
    style: null,
    size: 'L',
  });
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { products: allProducts } = useProducts();
  const otherProducts = allProducts.filter((p) => p.slug !== slug).slice(0, 4);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-7 h-7 border border-[#e5e4df] border-t-[#111111] rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-sm text-[#52524e]">Product not found</p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-6 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em]"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const selectedVariant = product.variants?.find((v) => v.size === selectedSize);
  const canBuy = selectedVariant && selectedVariant.stock_qty > 0 && !!selectedStyle;
  const ambientTheme =
    getTeamAmbientTheme(product.team?.slug) || getTeamAmbientThemeByProductSlug(slug);
  const teamAccent = ambientTheme?.accent || product.team?.color_hex || '#111111';
  const selectedStyleObj =
    JERSEY_STYLES.find((s) => s.id === selectedStyle) || JERSEY_STYLES[0];

  const handleAddToBag = () => {
    if (!canBuy) return;
    addItem(product, selectedStyleObj, selectedSize, 1, true);
  };

  const handleBuyNow = () => {
    if (!canBuy) return;
    setPaymentModalState({
      isOpen: true,
      product,
      style: selectedStyleObj,
      size: selectedSize,
    });
  };

  return (
    <div className="py-8 sm:py-14">
      <div className="container-hpl">
        {/* Breadcrumb */}
        <nav
          className="mb-8 text-[11px] uppercase tracking-[0.14em] text-[#6b6b66] flex items-center gap-2"
          aria-label="Breadcrumb"
        >
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="hover:text-[#111111] transition-colors"
          >
            Shop
          </button>
          <span>/</span>
          {product.team && (
            <>
              <button
                type="button"
                onClick={() => navigate(`/teams/${product.team.slug}`)}
                className="hover:text-[#111111] transition-colors"
              >
                {product.team.name}
              </button>
              <span>/</span>
            </>
          )}
          <span className="text-[#111111] font-medium truncate">{product.name}</span>
        </nav>

        {/* Product Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <ImageGallery
              key={product.id}
              images={product.images || []}
              accentTheme={ambientTheme}
            />
          </motion.div>

          {/* Right: Info */}
          <motion.div
            className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            {product.team && (
              <button
                type="button"
                onClick={() => navigate(`/teams/${product.team.slug}`)}
                style={
                  ambientTheme
                    ? {
                        backgroundColor: ambientTheme.surfaceTint,
                        borderColor: ambientTheme.borderTint,
                      }
                    : undefined
                }
                className="inline-flex items-center gap-2 px-3 py-1.5 border mb-4 w-fit group transition-colors"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: teamAccent }}
                />
                <span className="text-[10px] uppercase tracking-[0.18em] font-medium text-[#141413]">
                  {product.team.name}
                </span>
              </button>
            )}

            <div
              className="flex items-baseline justify-between gap-4 pb-5 border-b"
              style={{ borderColor: ambientTheme?.borderTint || '#e5e4df' }}
            >
              <h1 className="text-2xl sm:text-4xl font-semibold text-[#141413]">
                {product.name}
              </h1>
              <span className="text-xl sm:text-2xl font-semibold text-[#141413] whitespace-nowrap">
                {formatPrice(product.price)}
              </span>
            </div>

            <p className="text-sm text-[#3f3f3c] leading-relaxed py-5">
              {product.description}
            </p>

            {/* Style Picker */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#141413]">
                  01 · Select Cut
                </p>
                <span className="text-xs font-medium" style={{ color: teamAccent }}>
                  {selectedStyleObj.shortName}
                </span>
              </div>
              <JerseyStylePicker
                styles={JERSEY_STYLES}
                selected={selectedStyle}
                onSelect={setSelectedStyle}
                accentTheme={ambientTheme}
              />
            </div>

            {/* Size Picker */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#141413]">
                  02 · Select Size
                </p>
                <span className="text-xs font-medium" style={{ color: teamAccent }}>
                  {selectedSize ? `Size ${selectedSize}` : 'Select a size'}
                </span>
              </div>
              <SizePicker
                variants={product.variants || []}
                selected={selectedSize}
                onSelect={setSelectedSize}
                accentTheme={ambientTheme}
              />
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <MagneticButton
                  type="button"
                  variant="primary"
                  onClick={handleAddToBag}
                  onMouseEnter={() => setIsBagHovered(true)}
                  onMouseLeave={() => setIsBagHovered(false)}
                  disabled={!canBuy}
                  id="product-add-to-bag"
                  style={
                    ambientTheme
                      ? {
                          borderColor: teamAccent,
                          borderWidth: '1px',
                          boxShadow: isBagHovered
                            ? ambientTheme.hoverGlow
                            : `0 6px 18px -10px ${ambientTheme.glowPrimary}`,
                        }
                      : undefined
                  }
                  className="w-full py-4 transition-shadow duration-300"
                >
                  {!selectedSize
                    ? 'Select a Size'
                    : selectedVariant?.stock_qty === 0
                      ? 'Out of Stock'
                      : `Add to Bag · ${formatPrice(product.price)}`}
                </MagneticButton>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!canBuy}
                  id="product-buy-now"
                  style={
                    ambientTheme
                      ? { borderColor: ambientTheme.borderTint }
                      : undefined
                  }
                  className="w-full py-4 bg-white/90 text-[#141413] border border-[#111111] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#111111] hover:text-white transition-colors disabled:opacity-40"
                >
                  Buy Now (Direct UPI)
                </button>
              </div>

              <div
                className="p-4 bg-white/88 backdrop-blur-sm border text-[11px] text-[#3f3f3c] space-y-1.5 leading-relaxed"
                style={{ borderColor: ambientTheme?.borderTint || '#e5e4df' }}
              >
                <p className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[#141413] flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: teamAccent }}
                  />
                  <span>Terms & Hostel Delivery</span>
                </p>
                <p>
                  • <strong className="text-[#141413] font-medium">Made to Order:</strong> No refunds, cancellations, or returns once confirmed.
                </p>
                <p>
                  • <strong className="text-[#141413] font-medium">Delivery:</strong> Verified and delivered to your VIT Bhopal hostel room in 7–10 days.
                </p>
              </div>
            </div>

            {/* Meta */}
            <div
              className="mt-7 pt-5 border-t space-y-1.5 text-xs text-[#6b6b66]"
              style={{ borderColor: ambientTheme?.borderTint || '#e5e4df' }}
            >
              <p>Collection: <span className="text-[#141413]">Official HPL Collection</span></p>
              <p>Selected Silhouette: <span className="text-[#141413]">{selectedStyleObj?.fullName}</span></p>
              <p>Available Sizes: <span className="text-[#141413]">S · M · L · XL · XXL · 2XL · 3XL</span></p>
            </div>
          </motion.div>
        </div>

        {/* Explore Other House Kits */}
        {otherProducts.length > 0 && (
          <SectionReveal
            className="mt-20 pt-14 border-t"
          >
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6b6b66] mb-1.5">
                  More From The Archive
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#141413]">
                  Other House Kits
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="text-xs uppercase tracking-[0.16em] text-[#52524e] hover:text-[#111111] underline underline-offset-4"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {otherProducts.map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  index={i}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </SectionReveal>
        )}

        <PaymentModal
          isOpen={paymentModalState.isOpen}
          onClose={() => setPaymentModalState((prev) => ({ ...prev, isOpen: false }))}
          product={paymentModalState.product}
          selectedStyle={paymentModalState.style}
          selectedSize={paymentModalState.size}
        />

        <QuickViewModal
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onProceedToPayment={(p, s, sz) =>
            setPaymentModalState({
              isOpen: true,
              product: p,
              style: s,
              size: sz || 'L',
            })
          }
        />
      </div>
    </div>
  );
}
