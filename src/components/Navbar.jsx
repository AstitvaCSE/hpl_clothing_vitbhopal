import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import TeamWardrobe from './TeamWardrobe';

/**
 * Navbar — sticky minimal editorial header that transitions background on scroll,
 * with a clean cart badge, Wardrobe trigger, and slide-over mobile drawer.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wardrobeOpen, setWardrobeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] h-16 transition-all duration-300 ${
          scrolled
            ? 'bg-[#faf9f6]/92 backdrop-blur-md border-b border-[#e5e4df] shadow-[0_1px_12px_rgba(0,0,0,0.03)]'
            : 'bg-[#faf9f6]/70 backdrop-blur-xs border-b border-transparent'
        }`}
      >
        <nav
          className="container-hpl h-full flex items-center justify-between gap-4"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Left: Brand */}
          <Link
            to="/"
            className="flex items-center gap-3 no-underline group"
            id="nav-logo"
          >
            <img
              src="/images/hpl_logo.png"
              alt="HPL Logo"
              className="h-8 w-auto object-contain"
              style={{ maxWidth: 36 }}
            />
            <span className="font-heading text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#111111]">
              HPL Clothing
            </span>
          </Link>

          {/* Center: Desktop nav links */}
          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                id={`nav-${link.label.toLowerCase()}`}
                className={`relative text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-200 py-1 ${
                  isActive(link.to)
                    ? 'text-[#111111]'
                    : 'text-[#6c6c67] hover:text-[#111111]'
                }`}
              >
                {link.label}
                {isActive(link.to) && (
                  <motion.span
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111]"
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setWardrobeOpen(true)}
              id="nav-wardrobe"
              className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#6c6c67] hover:text-[#111111] transition-colors flex items-center gap-2"
            >
              <span>Wardrobe</span>
              <span className="text-[9px] uppercase tracking-[0.12em] px-1.5 py-0.5 border border-[#e5e4df] bg-white text-[#52524e]">
                Soon
              </span>
            </button>

            <a
              href="https://www.hplvitbhopal.site"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-official-site"
              className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#6c6c67] hover:text-[#111111] transition-colors flex items-center gap-1"
            >
              <span>HPL Site</span>
              <span className="text-[10px]">↗</span>
            </a>
          </div>

          {/* Right: Cart & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCart}
              id="nav-cart"
              aria-label={`Open shopping bag, ${totalCount} items`}
              className="relative inline-flex items-center gap-2 px-3 py-1.5 border border-[#e5e4df] bg-white hover:border-[#111111] text-[#111111] transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="text-[11px] uppercase tracking-[0.14em] font-medium hidden sm:inline">
                Bag
              </span>
              <motion.span
                key={totalCount}
                initial={{ scale: 0.72 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 480, damping: 20 }}
                className={`min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center text-[10px] font-semibold transition-colors ${
                  totalCount > 0
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#f2f1ec] text-[#52524e]'
                }`}
              >
                {totalCount}
              </motion.span>
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden w-9 h-9 border border-[#e5e4df] bg-white flex items-center justify-center text-[#111111]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              id="nav-hamburger"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[199] md:hidden">
            <motion.div
              className="fixed inset-0 bg-black/35 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              className="fixed top-0 right-0 bottom-0 w-72 bg-[#faf9f6] border-l border-[#e5e4df] z-[200] flex flex-col justify-between p-6 pt-5"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-2 border-b border-[#e5e4df]">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a84] font-medium">
                    Menu
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="w-9 h-9 border border-[#e5e4df] bg-white text-[#111111] flex items-center justify-center"
                    aria-label="Close mobile menu"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <div className="flex flex-col divide-y divide-[#e5e4df]">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`py-4 text-sm uppercase tracking-[0.18em] font-medium flex items-center justify-between ${
                      isActive(link.to) ? 'text-[#111111]' : 'text-[#6c6c67]'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{link.label}</span>
                    {isActive(link.to) && <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />}
                  </Link>
                ))}

                <button
                  type="button"
                  className="py-4 text-sm uppercase tracking-[0.18em] font-medium text-[#6c6c67] hover:text-[#111111] text-left flex items-center justify-between"
                  onClick={() => {
                    setMobileOpen(false);
                    setWardrobeOpen(true);
                  }}
                >
                  <span>Wardrobe</span>
                  <span className="text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 border border-[#e5e4df] bg-white text-[#52524e]">
                    Soon
                  </span>
                </button>

                <button
                  type="button"
                  className="py-4 text-sm uppercase tracking-[0.18em] font-medium text-[#111111] text-left flex items-center justify-between"
                  onClick={() => {
                    setMobileOpen(false);
                    openCart();
                  }}
                >
                  <span>Shopping Bag</span>
                  <span className="text-xs font-semibold px-2 py-0.5 bg-[#111111] text-white">
                    {totalCount}
                  </span>
                </button>
              </div>
              </div>

              <div className="pt-6 border-t border-[#e5e4df] space-y-3">
                <a
                  href="https://www.hplvitbhopal.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-[#111111] text-[#111111] text-xs uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-2 hover:bg-[#111111] hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>HPL Official Site</span>
                  <span>↗</span>
                </a>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#8a8a84] text-center">
                  VIT Bhopal · Official Store
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed nav */}
      <div className="h-16" />

      {/* Team Wardrobe Modal */}
      <TeamWardrobe isOpen={wardrobeOpen} onClose={() => setWardrobeOpen(false)} />
    </>
  );
}
