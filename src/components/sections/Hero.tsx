import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay },
});

const stats = [
  { value: '120+', label: 'Products Delivered' },
  { value: '18',   label: 'Countries Served' },
  { value: '98%',  label: 'Client Retention' },
  { value: '8yr',  label: 'Industry Experience' },
];

/* ── Mini dashboard mock UI ── */
const DashboardMockup = () => (
  <div className="relative w-full max-w-[480px] mx-auto">
    {/* Glow blobs behind mockup */}
    <div className="absolute -inset-8 rounded-3xl bg-[#5e17eb]/20 blur-3xl" />
    <div className="absolute -inset-8 translate-x-6 translate-y-4 rounded-3xl bg-[#e311e4]/15 blur-3xl" />

    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative rounded-2xl border border-white/[0.10] bg-[#0e0926]/80 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/50"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.08] bg-white/[0.03]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#e311e4]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#8439f6]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#31c8fc]/80" />
        <span className="flex-1 mx-3 h-5 rounded-md bg-white/[0.06] flex items-center px-2">
          <span className="text-[10px] text-slate-500 font-mono">dashboard.qodeways.io</span>
        </span>
      </div>

      <div className="p-4 space-y-3">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Revenue',   value: '$2.4M',  change: '+18%', color: 'from-[#5e17eb] to-[#8439f6]' },
            { label: 'Users',     value: '8.2K',   change: '+24%', color: 'from-[#8439f6] to-[#e311e4]' },
            { label: 'Uptime',    value: '99.9%',  change: '+0.1%',color: 'from-[#5cacd4] to-[#31c8fc]' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-3 bg-white/[0.04] border border-white/[0.06]">
              <p className="text-[10px] text-slate-500 font-medium">{s.label}</p>
              <p className={`text-sm font-bold mt-0.5 bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
                {s.value}
              </p>
              <span className="text-[9px] text-emerald-400 font-semibold">{s.change}</span>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="rounded-xl p-3 bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Performance</p>
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#5e17eb]/20 text-[#a57af3]">Live</span>
          </div>
          <div className="flex items-end gap-1 h-14">
            {[35, 52, 42, 68, 55, 78, 65, 88, 72, 94, 81, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.8 + i * 0.05, duration: 0.4, ease: 'backOut' }}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-sm origin-bottom ${
                  i === 11
                    ? 'bg-gradient-to-t from-[#5e17eb] to-[#e311e4]'
                    : 'bg-white/[0.12]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="space-y-1.5">
          {[
            { icon: '🚀', text: 'v2.4.0 deployed successfully', time: '2m ago', color: 'text-emerald-400' },
            { icon: '⚡', text: 'API response time improved 40%', time: '8m ago', color: 'text-[#31c8fc]' },
            { icon: '🛡️', text: 'Security scan completed — clean', time: '15m ago', color: 'text-[#8439f6]' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05]">
              <span className="text-xs">{item.icon}</span>
              <span className="flex-1 text-[10px] text-slate-400 truncate">{item.text}</span>
              <span className={`text-[9px] font-semibold flex-shrink-0 ${item.color}`}>{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>

    {/* Floating badge */}
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      className="absolute -bottom-4 -left-4 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-white/[0.12] bg-[#0e0926]/90 backdrop-blur-xl shadow-xl"
    >
      <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#5e17eb] to-[#31c8fc] flex items-center justify-center flex-shrink-0">
        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      </div>
      <div>
        <p className="text-[10px] font-bold text-white">Client NPS Score</p>
        <p className="text-[10px] text-[#31c8fc] font-semibold">96 / 100 ★★★★★</p>
      </div>
    </motion.div>

    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      className="absolute -top-4 -right-2 flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.12] bg-[#0e0926]/90 backdrop-blur-xl shadow-xl"
    >
      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <p className="text-[10px] font-semibold text-slate-300">All systems operational</p>
    </motion.div>
  </div>
);

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* ── Animated background ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Base radial gradients */}
        <div className="absolute inset-0 bg-[#070511]" />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[70%] rounded-full bg-[#5e17eb] blur-[120px] opacity-30"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[-20%] right-[-5%] w-[50%] h-[60%] rounded-full bg-[#e311e4] blur-[120px] opacity-20"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute top-[30%] right-[20%] w-[35%] h-[40%] rounded-full bg-[#31c8fc] blur-[100px] opacity-15"
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── Left content ── */}
          <div>
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} className="inline-flex">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#5e17eb]/40 bg-[#5e17eb]/10 text-xs font-semibold text-[#a57af3] tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5e17eb] animate-pulse" />
                Trusted by 120+ Companies Worldwide
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.2)}
              className="mt-6 font-display font-black text-4xl sm:text-5xl xl:text-6xl leading-[1.08] tracking-tight text-white"
            >
              Innovate. Build.{' '}
              <span className="block mt-1 bg-gradient-to-r from-[#5e17eb] via-[#8439f6] to-[#e311e4] bg-clip-text text-transparent">
                Scale Your Digital
              </span>
              <span className="block">Future.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              {...fadeUp(0.3)}
              className="mt-6 text-lg text-slate-400 leading-relaxed max-w-lg"
            >
              We engineer world-class web, mobile, and cloud products for ambitious teams — from
              discovery to deployment at startup speed, enterprise scale.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.4)} className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-display font-bold text-sm text-white overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.97]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#5e17eb] to-[#8439f6] transition-all duration-300 group-hover:from-[#8439f6] group-hover:to-[#e311e4]" />
                <span className="relative">Get Started</span>
                <svg className="relative w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
                </svg>
              </button>

              <button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-display font-bold text-sm text-slate-300 border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] hover:text-white hover:border-white/20 transition-all duration-200"
              >
                View Services
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              {...fadeUp(0.5)}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5"
            >
              {stats.map((s) => (
                <div key={s.label} className="relative">
                  <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-[#5e17eb]/30 to-[#8439f6]/10 blur-sm" />
                  <div className="relative rounded-xl px-3 py-3 border border-white/[0.08] bg-white/[0.03]">
                    <p className="text-2xl font-black font-display bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                      {s.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-tight">{s.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Dashboard mockup ── */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <DashboardMockup />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600 font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-4 h-4 text-slate-600"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
