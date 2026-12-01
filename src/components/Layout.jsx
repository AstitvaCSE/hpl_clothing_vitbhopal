import { useEffect, lazy, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import { ScrollProgressBar } from './MotionPrimitives';
import { getTeamAmbientThemeByProductSlug } from '@/lib/teamThemes';

const ScrollScene3D = lazy(() => import('./ScrollScene3D'));

/**
 * Layout — wraps all pages with fixed scroll-synced 3D scene, ambient product-page
 * team atmosphere, scroll progress bar, sticky minimal Navbar, Footer, and CartDrawer.
 */
export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const activeProductSlug = location.pathname.startsWith('/products/')
    ? location.pathname.slice('/products/'.length)
    : null;
  const ambientTheme = getTeamAmbientThemeByProductSlug(activeProductSlug);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#faf9f6] text-[#111111]">
      {/* Team-Specific Ambient Atmospheric Background (on product pages) */}
      <AnimatePresence>
        {ambientTheme && (
          <motion.div
            key={ambientTheme.teamSlug}
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Primary Top-Left Radial Wash */}
            <div
              className="absolute -top-32 -left-32 w-[65vw] h-[65vw] max-w-[780px] max-h-[780px] rounded-full blur-[90px]"
              style={{ background: ambientTheme.glowPrimary }}
            />
            {/* Secondary Bottom-Right Mesh Glow */}
            <div
              className="absolute -bottom-32 -right-24 w-[60vw] h-[60vw] max-w-[740px] max-h-[740px] rounded-full blur-[100px]"
              style={{ background: ambientTheme.glowSecondary }}
            />
            {/* Soft Center-Left Mesh Backdrop */}
            <div
              className="absolute inset-0 opacity-60"
              style={{
                background: `radial-gradient(ellipse 75% 65% at 28% 36%, ${ambientTheme.meshTint} 0%, transparent 72%)`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={null}>
        <ScrollScene3D accentColor={ambientTheme?.scene3d || null} />
      </Suspense>

      <ScrollProgressBar />
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="relative z-10 flex-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
      <CartDrawer />
    </div>
  );
}
