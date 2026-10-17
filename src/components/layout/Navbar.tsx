import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, site } from '../../config/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  /* ── Scroll detection for background blur ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close the mobile menu whenever the page changes ── */
  useEffect(() => setMenuOpen(false), [pathname]);

  /* ── Close the mobile menu with Escape ── */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1030] transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#070511]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-xl shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 focus-visible:outline-none" aria-label={`${site.name} home`}>
            <span className="relative grid h-10 w-10 place-items-center rounded-xl overflow-hidden flex-shrink-0">
              <span className="absolute inset-0 bg-gradient-to-br from-[#5e17eb] via-[#8439f6] to-[#e311e4]" />
              <span className="relative z-10 text-base font-black tracking-tighter text-white">Q</span>
            </span>
            <span className="hidden sm:block font-display font-bold text-sm tracking-wide bg-gradient-to-r from-white via-purple-200 to-fuchsia-300 bg-clip-text text-transparent">
              {site.name}
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.15em] rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e17eb]/50 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-white/[0.08]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${site.phone.tel}`}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              {site.phone.display}
            </a>
            <Link
              to="/contact"
              className="relative px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] rounded-xl overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e17eb]/60"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#5e17eb] to-[#8439f6] transition-all duration-300 group-hover:from-[#8439f6] group-hover:to-[#e311e4]" />
              <span className="relative text-white">Get Started</span>
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-colors focus-visible:outline-none"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-5 bg-slate-300 rounded-full origin-center"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-5 bg-slate-300 rounded-full"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-5 bg-slate-300 rounded-full origin-center"
            />
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-white/[0.06] bg-[#070511]/95 backdrop-blur-xl"
          >
            <nav className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block w-full px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-[0.12em] transition-all ${
                        isActive ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="mt-3 grid grid-cols-2 gap-2"
              >
                <a
                  href={`tel:${site.phone.tel}`}
                  className="py-3 rounded-xl text-center text-sm font-bold uppercase tracking-[0.15em] text-slate-200 border border-white/10 bg-white/[0.04]"
                >
                  Call Us
                </a>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="py-3 rounded-xl text-center text-sm font-bold uppercase tracking-[0.15em] text-white bg-gradient-to-r from-[#5e17eb] to-[#8439f6]"
                >
                  Get Started
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
