import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero, { primaryBtn, secondaryBtn } from '../components/sections/PageHero';
import Testimonials from '../components/sections/Testimonials';
import { projects } from '../components/sections/Projects';
import { usePageTitle } from '../app/usePageTitle';
import { whatsappUrl } from '../config/site';

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const caseStudies: Record<string, { challenge: string; solution: string; outcome: string }> = {
  finserve: {
    challenge: 'Manual underwriting stalled approvals for a high-growth lending team, and audits took weeks.',
    solution: 'A real-time risk-scoring engine with automated underwriting workflows and a compliance-ready audit trail.',
    outcome: 'Approval time dropped from days to minutes — 62% faster credit decisions.',
  },
  logitrack: {
    challenge: 'Disconnected carrier data caused shipment delays, blind spots and missed SLAs.',
    solution: 'A unified tracking platform integrating 12 global carriers with live route optimization and predictive delay alerts.',
    outcome: 'On-time delivery improved by 28% in the first quarter after launch.',
  },
  healthhub: {
    challenge: 'Patient engagement lagged because scheduling, messaging and records lived in separate systems.',
    solution: 'A HIPAA-ready patient portal with smart scheduling, telehealth video and AI-assisted triage.',
    outcome: 'Patient engagement rose 3.4x and support tickets fell by 41%.',
  },
  eduflow: {
    challenge: 'A fast-growing ed-tech company outgrew its one-size-fits-all course platform.',
    solution: 'An adaptive learning SaaS with personalized content paths, instructor analytics and live collaboration.',
    outcome: 'Now serving 200K+ active learners with subscription billing built in.',
  },
};

export default function Portfolio() {
  usePageTitle('Portfolio');

  return (
    <>
      <PageHero
        badge="Our Work"
        title="Case Studies That"
        highlight="Prove Velocity"
        description="We partner with product leaders to deliver measurable business outcomes. Here's a snapshot of recent engagements."
      />

      <section className="relative pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {projects.map((p, i) => {
            const cs = caseStudies[p.slug];
            return (
              <motion.article
                id={p.slug}
                key={p.slug}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, ease }}
                className="scroll-mt-24 grid lg:grid-cols-5 rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0e0926]/60"
              >
                {/* Visual */}
                <div className={`relative min-h-[200px] lg:col-span-2 bg-gradient-to-br ${p.gradient} p-6 flex flex-col justify-between ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="absolute inset-0 opacity-30 pointer-events-none">
                    <div className="absolute top-6 right-6 w-32 h-32 rounded-full border border-white/30" />
                    <div className="absolute bottom-6 left-6 w-20 h-20 rounded-full border border-white/20" />
                  </div>
                  <span className="relative self-start px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm text-xs font-bold text-white border border-white/20">
                    {p.category}
                  </span>
                  <div className="relative">
                    <p className="font-display text-5xl font-black text-white drop-shadow-lg">{p.metric.value}</p>
                    <p className="text-sm text-white/85 font-medium">{p.metric.label}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-3 p-6 sm:p-8">
                  <h2 className="font-display font-bold text-2xl text-white">{p.title}</h2>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.description}</p>

                  <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                    {([
                      ['Challenge', cs.challenge],
                      ['Solution', cs.solution],
                      ['Outcome', cs.outcome],
                    ] as const).map(([label, text]) => (
                      <div key={label} className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
                        <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#7cc0ff]">{label}</dt>
                        <dd className="mt-2 text-sm text-slate-300 leading-relaxed">{text}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-400 border border-white/[0.08] bg-white/[0.04]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* Request deeper walkthrough */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 sm:p-10 text-center">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white">Want a deeper walkthrough?</h2>
            <p className="mt-3 text-slate-400 max-w-xl mx-auto">
              We can share detailed architecture diagrams, product KPIs and outcomes on a call.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link to="/contact" className={primaryBtn}>Request Full Portfolio</Link>
              <a href={whatsappUrl('Hi Qodeways, could you share your detailed portfolio?')} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
