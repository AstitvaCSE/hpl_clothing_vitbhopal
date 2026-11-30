import { useEffect, lazy, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import { ScrollProgressBar } from './MotionPrimitives';

const ScrollScene3D = lazy(() => import('./ScrollScene3D'));

/**
 * Layout — wraps all pages with fixed scroll-synced 3D scene, scroll progress bar,
 * sticky minimal Navbar, Footer, CartDrawer, and smooth page transitions.
 */
export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#faf9f6] text-[#111111]">
      <Suspense fallback={null}>
        <ScrollScene3D />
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
