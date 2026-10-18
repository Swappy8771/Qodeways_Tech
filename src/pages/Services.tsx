import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero, { SectionHeading, primaryBtn, secondaryBtn } from '../components/sections/PageHero';
import ServicesGrid from '../components/sections/Services';
import { usePageTitle } from '../app/usePageTitle';
import { whatsappUrl } from '../config/site';

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const capabilities = [
  {
    title: 'Product Engineering',
    items: [
      'Greenfield builds and legacy rebuilds for SaaS platforms',
      'API architecture, scalability, and performance tuning',
      'Frontend engineering with React and modern UI systems',
    ],
    gradient: 'from-[#5e17eb] to-[#8439f6]',
  },
  {
    title: 'Cloud & DevOps',
    items: [
      'Cloud migration strategy and execution on AWS & Azure',
      'Infrastructure as code and CI/CD automation',
      'Observability, uptime SLAs, and incident response playbooks',
    ],
    gradient: 'from-[#31c8fc] to-[#5cacd4]',
  },
  {
    title: 'UX & Digital Experience',
    items: [
      'Design systems and multi-product consistency',
      'Rapid prototyping and usability validation',
      'Conversion-focused journeys and accessibility',
    ],
    gradient: 'from-[#e311e4] to-[#8439f6]',
  },
  {
    title: 'Data & AI Enablement',
    items: [
      'Analytics instrumentation and dashboards',
      'ETL pipelines and data warehouse modeling',
      'AI-assisted workflows, copilots, and search',
    ],
    gradient: 'from-[#8439f6] to-[#31c8fc]',
  },
];

const process = [
  { step: '01', title: 'Discover', body: 'Workshops to understand your users, goals, constraints and success metrics.' },
  { step: '02', title: 'Design',   body: 'Architecture, UX flows and clickable prototypes validated before a line of production code.' },
  { step: '03', title: 'Build',    body: 'Two-week sprints with weekly demos, code reviews and automated testing.' },
  { step: '04', title: 'Launch & Scale', body: 'Zero-downtime releases, monitoring and ongoing support as you grow.' },
];

const stack = ['React', 'Next.js', 'TypeScript', 'Node.js', 'React Native', 'Flutter', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'];

export default function Services() {
  usePageTitle('Services');

  return (
    <>
      <PageHero
        badge="Our Services"
        title="Modern Engineering for"
        highlight="Modern Teams"
        description="End-to-end product execution — strategy, design, engineering and cloud — with senior talent and platform thinking baked in."
      >
        <Link to="/contact" className={primaryBtn}>Discuss Your Project</Link>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>Chat on WhatsApp</a>
      </PageHero>

      {/* What we do — same cards as the Home page */}
      <ServicesGrid afterHero />

      {/* Capability detail */}
      <section id="service-details" className="relative py-24 lg:py-32 bg-[#0a0719] scroll-mt-16">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Capabilities"
            title="What's Included"
            highlight="In Every Engagement"
            description="Each engagement is staffed with the right mix of specialists for your goals."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {capabilities.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-7 hover:border-white/[0.15] transition-colors"
              >
                <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${c.gradient} mb-5`} />
                <h3 className="font-display font-bold text-xl text-white">{c.title}</h3>
                <ul className="mt-4 space-y-3">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                      <svg className="mt-0.5 w-4 h-4 flex-shrink-0 text-[#31c8fc]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-24 lg:py-32">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="How We Work" title="A Proven" highlight="Delivery Process" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                className="relative rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
              >
                <p className="font-display font-black text-4xl bg-gradient-to-r from-[#5e17eb] to-[#e311e4] bg-clip-text text-transparent">{p.step}</p>
                <h3 className="mt-3 font-display font-bold text-lg text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="relative pb-24 lg:pb-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">Technologies we work with</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {stack.map((t) => (
              <span key={t} className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 border border-white/[0.08] bg-white/[0.04]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
