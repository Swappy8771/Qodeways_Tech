import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { primaryBtn, secondaryBtn } from '../components/sections/PageHero';
import { usePageTitle } from '../app/usePageTitle';
import { navLinks } from '../config/site';

export default function NotFound() {
  usePageTitle('Page Not Found');
  const { pathname } = useLocation();

  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center pt-32 pb-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[10%] w-[50%] h-[70%] rounded-full bg-[#1a7fe8] blur-[120px] opacity-20" />
        <div className="absolute bottom-[-20%] right-[5%] w-[40%] h-[60%] rounded-full bg-[#e30ce4] blur-[120px] opacity-15" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center"
      >
        <p className="font-display font-black text-8xl sm:text-9xl bg-gradient-to-r from-[#1a7fe8] via-[#7243f4] to-[#e30ce4] bg-clip-text text-transparent">
          404
        </p>
        <h1 className="mt-4 font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
          This page took a wrong turn
        </h1>
        <p className="mt-4 text-slate-400 break-words">
          We couldn't find <span className="font-mono text-slate-300">{pathname}</span>. It may have been moved, or the link may be mistyped.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Link to="/" className={primaryBtn}>Back to Home</Link>
          <Link to="/contact" className={secondaryBtn}>Contact Us</Link>
        </div>

        <nav aria-label="Popular pages" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {navLinks.filter((l) => l.to !== '/').map((l) => (
            <Link key={l.to} to={l.to} className="text-slate-500 hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>
      </motion.div>
    </section>
  );
}
