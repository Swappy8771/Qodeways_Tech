import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    description:
      'High-performance web apps built with modern frameworks — React, Next.js, Node.js. Pixel-perfect, blazing fast, built to last.',
    gradient: 'from-[#1a7fe8] to-[#7243f4]',
    glow: 'rgba(26,127,232,0.3)',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Mobile Apps',
    description:
      'Native & cross-platform iOS / Android apps using React Native and Flutter. Delightful UX from day one.',
    gradient: 'from-[#7243f4] to-[#e30ce4]',
    glow: 'rgba(114,67,244,0.3)',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: 'SaaS Solutions',
    description:
      'End-to-end SaaS product development with subscription billing, multi-tenancy, usage metering, and analytics built in.',
    gradient: 'from-[#e30ce4] to-[#7243f4]',
    glow: 'rgba(227,12,228,0.3)',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
      </svg>
    ),
    title: 'AI Integration',
    description:
      'LLM-powered features, intelligent automation, and machine learning pipelines integrated seamlessly into your product.',
    gradient: 'from-[#1fb2f3] to-[#38d1ff]',
    glow: 'rgba(56,209,255,0.25)',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    title: 'Cloud Services',
    description:
      'AWS and Azure architecture, serverless deployments, Kubernetes orchestration, and DevOps pipelines for zero-downtime delivery.',
    gradient: 'from-[#38d1ff] to-[#1fb2f3]',
    glow: 'rgba(31,178,243,0.25)',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'UI/UX Design',
    description:
      'Research-driven design, interactive prototypes, and scalable design systems that convert visitors into loyal customers.',
    gradient: 'from-[#1a7fe8] to-[#38d1ff]',
    glow: 'rgba(26,127,232,0.25)',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

/** `afterHero`: tighter top spacing when placed directly under a PageHero. */
export default function Services({ afterHero = false }: { afterHero?: boolean }) {
  return (
    <section id="services" className={`relative overflow-hidden ${afterHero ? 'pt-4 pb-24 lg:pt-6 lg:pb-32' : 'py-24 lg:py-32'}`}>
      {/* Background */}
      <div className="absolute inset-0 bg-[#070511]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0e0926]/60 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] rounded-full bg-[#1a7fe8]/[0.06] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1a7fe8]/30 bg-[#1a7fe8]/10 text-xs font-semibold text-[#7cc0ff] tracking-wide mb-4">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="3" />
            </svg>
            What We Do
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Services Built for{' '}
            <span className="bg-gradient-to-r from-[#1a7fe8] to-[#e30ce4] bg-clip-text text-transparent">
              Growth
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            From idea to launch and beyond — we cover every layer of the modern tech stack.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="group relative rounded-2xl p-6 border border-white/[0.07] bg-white/[0.03] overflow-hidden cursor-default
                         transition-all duration-300 hover:border-white/[0.15] hover:-translate-y-1"
              style={{ '--glow': s.glow } as React.CSSProperties}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ boxShadow: `inset 0 0 60px ${s.glow}` }}
              />
              {/* Gradient border on hover */}
              <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                style={{
                  background: `linear-gradient(135deg, ${s.glow}, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div className={`relative inline-flex p-3 rounded-xl bg-gradient-to-br ${s.gradient} mb-4 text-white shadow-lg`}>
                {s.icon}
              </div>

              {/* Content */}
              <h3 className="relative font-display font-bold text-lg text-white mb-2 group-hover:text-white transition-colors">
                {s.title}
              </h3>
              <p className="relative text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {s.description}
              </p>

              {/* Arrow */}
              <Link
                to="/services#service-details"
                className="relative mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-[#7cc0ff] transition-all duration-200 group-hover:gap-2"
              >
                Learn more
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
