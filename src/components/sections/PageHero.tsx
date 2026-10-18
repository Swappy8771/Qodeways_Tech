import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

interface PageHeroProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  children?: ReactNode;
}

/** Banner at the top of inner pages — same visual language as the Home hero, shorter. */
export default function PageHero({ badge, title, highlight, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 lg:pt-40 lg:pb-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#070511]" />
        <div className="absolute top-[-30%] left-[-10%] w-[60%] h-[90%] rounded-full bg-[#1a7fe8] blur-[120px] opacity-25" />
        <div className="absolute bottom-[-40%] right-[-5%] w-[50%] h-[80%] rounded-full bg-[#e30ce4] blur-[120px] opacity-15" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        {/* Fade into the page so the glow doesn't end in a hard line */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[#070511]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1a7fe8]/40 bg-[#1a7fe8]/10 text-xs font-semibold text-[#7cc0ff] tracking-wide"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1a7fe8] animate-pulse" />
          {badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
          className="mt-6 font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-white"
        >
          {title}{' '}
          <span className="bg-gradient-to-r from-[#1a7fe8] via-[#7243f4] to-[#e30ce4] bg-clip-text text-transparent">
            {highlight}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="mt-6 text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto"
        >
          {description}
        </motion.p>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** Shared section heading used on inner pages. */
export function SectionHeading({ badge, title, highlight, description }: Omit<PageHeroProps, 'children' | 'description'> & { description?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease }}
      className="text-center max-w-2xl mx-auto mb-14"
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#7243f4]/30 bg-[#7243f4]/10 text-xs font-semibold text-[#7cc0ff] tracking-wide mb-4">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
        {badge}
      </span>
      <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
        {title}{' '}
        <span className="bg-gradient-to-r from-[#7243f4] to-[#38d1ff] bg-clip-text text-transparent">{highlight}</span>
      </h2>
      {description && <p className="mt-4 text-slate-400 text-lg leading-relaxed">{description}</p>}
    </motion.div>
  );
}

export const primaryBtn =
  'group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-display font-bold text-sm text-white overflow-hidden bg-gradient-to-r from-[#1a7fe8] to-[#7243f4] hover:from-[#7243f4] hover:to-[#e30ce4] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]';
export const secondaryBtn =
  'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-display font-bold text-sm text-slate-300 border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] hover:text-white hover:border-white/20 transition-all duration-200';
