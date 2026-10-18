import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const projects = [
  {
    slug: 'finserve',
    title: 'FinServe Lending Suite',
    description:
      'Reduced loan decision latency by 62% through real-time risk scoring, automated underwriting workflows, and a compliance-ready audit trail.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'AI/ML'],
    gradient: 'from-[#1a7fe8] via-[#7243f4] to-[#e30ce4]',
    accent: '#1a7fe8',
    metric: { value: '62%', label: 'Faster Decisions' },
    category: 'Fintech',
  },
  {
    slug: 'logitrack',
    title: 'LogiTrack Command Center',
    description:
      'Unified 12 global carriers into a single real-time logistics platform with live route optimization and predictive delay modeling.',
    tags: ['Next.js', 'GraphQL', 'Redis', 'Kubernetes', 'GCP'],
    gradient: 'from-[#38d1ff] via-[#1fb2f3] to-[#7243f4]',
    accent: '#38d1ff',
    metric: { value: '12x', label: 'Carrier Unification' },
    category: 'Logistics',
  },
  {
    slug: 'healthhub',
    title: 'HealthHub Patient Portal',
    description:
      'HIPAA-ready healthcare experience platform that increased patient engagement by 3.4x with smart scheduling, telehealth, and AI triage.',
    tags: ['React Native', 'Django', 'AWS', 'HIPAA', 'WebRTC'],
    gradient: 'from-[#e30ce4] via-[#7243f4] to-[#1a7fe8]',
    accent: '#e30ce4',
    metric: { value: '3.4x', label: 'Engagement Lift' },
    category: 'Healthcare',
  },
  {
    slug: 'eduflow',
    title: 'EduFlow Learning SaaS',
    description:
      'Adaptive learning platform serving 200K+ students with personalized content delivery, instructor analytics, and live collaboration tools.',
    tags: ['Vue.js', 'Fastify', 'MongoDB', 'Stripe', 'Vercel'],
    gradient: 'from-[#1fb2f3] via-[#38d1ff] to-[#1a7fe8]',
    accent: '#1fb2f3',
    metric: { value: '200K+', label: 'Active Learners' },
    category: 'EdTech',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#070511]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0719]/50 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[60%] h-[50%] bg-[#e30ce4]/[0.04] blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e30ce4]/30 bg-[#e30ce4]/10 text-xs font-semibold text-[#f05ef1] tracking-wide mb-4">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
              Our Work
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Proof in{' '}
              <span className="bg-gradient-to-r from-[#e30ce4] to-[#38d1ff] bg-clip-text text-transparent">
                Production
              </span>
            </h2>
            <p className="mt-3 text-slate-400 text-lg max-w-xl">
              Real products. Real metrics. Real impact across industries.
            </p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-semibold text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
          >
            Start a Project
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
            </svg>
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {projects.map((p) => (
            <motion.div
              key={p.title}
              variants={item}
              className="group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0e0926]/60 hover:border-white/[0.15] transition-all duration-300 hover:-translate-y-1"
            >
              {/* Gradient visual header */}
              <div className={`relative h-44 bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                {/* Abstract decoration */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-4 right-4 w-28 h-28 rounded-full border border-white/30" />
                  <div className="absolute top-8 right-8 w-16 h-16 rounded-full border border-white/20" />
                  <div className="absolute bottom-4 left-4 w-20 h-20 rounded-full border border-white/20" />
                </div>
                {/* Category + metric */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm text-xs font-bold text-white border border-white/20">
                    {p.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 text-right">
                  <p className="text-2xl font-black text-white drop-shadow-lg">{p.metric.value}</p>
                  <p className="text-xs text-white/80 font-medium">{p.metric.label}</p>
                </div>
                {/* Browser bar decoration */}
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-xl border border-white/20 bg-black/20 backdrop-blur-sm p-3">
                  <div className="flex gap-1.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-white/40" />
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-white/20 rounded-full w-full" />
                    <div className="h-1.5 bg-white/15 rounded-full w-3/4" />
                    <div className="h-1.5 bg-white/10 rounded-full w-1/2" />
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link
                    to={`/portfolio#${p.slug}`}
                    className="px-5 py-2.5 rounded-xl bg-white text-gray-900 text-sm font-bold hover:bg-slate-100 transition-colors shadow-xl"
                  >
                    View Case Study →
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-white mb-2">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{p.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-400 border border-white/[0.08] bg-white/[0.04]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
