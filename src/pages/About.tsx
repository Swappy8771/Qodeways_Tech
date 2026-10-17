import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero, { SectionHeading, primaryBtn, secondaryBtn } from '../components/sections/PageHero';
import WhyUs from '../components/sections/WhyUs';
import { usePageTitle } from '../app/usePageTitle';

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const pillars = [
  {
    title: 'Mission',
    body: 'Empower ambitious teams to launch resilient, human-centered software with confidence.',
    gradient: 'from-[#5e17eb] to-[#8439f6]',
  },
  {
    title: 'Vision',
    body: 'Be the most trusted engineering partner for digital leaders across industries.',
    gradient: 'from-[#8439f6] to-[#e311e4]',
  },
  {
    title: 'Values',
    body: 'Transparency, craftsmanship, and a bias for measurable outcomes in everything we ship.',
    gradient: 'from-[#5cacd4] to-[#31c8fc]',
  },
];

const stats = [
  { value: '120+', label: 'Products Delivered' },
  { value: '18',   label: 'Countries Served' },
  { value: '98%',  label: 'Client Retention' },
  { value: '8yr',  label: 'Industry Experience' },
];

const leadership = [
  { name: 'Aarav Mehta', role: 'Founder & Product Strategy', initials: 'AM', gradient: 'from-[#5e17eb] to-[#8439f6]' },
  { name: 'Nisha Rao',   role: 'Head of Engineering',        initials: 'NR', gradient: 'from-[#8439f6] to-[#e311e4]' },
  { name: 'Samir Khan',  role: 'Cloud & DevOps Lead',        initials: 'SK', gradient: 'from-[#5cacd4] to-[#31c8fc]' },
  { name: 'Elena Park',  role: 'Experience Design Lead',     initials: 'EP', gradient: 'from-[#e311e4] to-[#5e17eb]' },
];

export default function About() {
  usePageTitle('About Us');

  return (
    <>
      <PageHero
        badge="About Us"
        title="Engineering Trust in"
        highlight="Every Release"
        description="Qodeways Technology is a Pune-based software partner focused on clarity, velocity and lasting impact. We combine product strategy, deep engineering and operational excellence to help teams ship critical platforms."
      />

      {/* Stats */}
      <section className="relative pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-5 text-center">
              <p className="font-display font-black text-3xl bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">{s.value}</p>
              <p className="mt-1 text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="relative pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Who We Are" title="What" highlight="Drives Us" />
          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 sm:p-7"
              >
                <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${p.gradient} mb-5`} />
                <h3 className="font-display font-bold text-xl text-white">{p.title}</h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />

      {/* Leadership */}
      <section className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Leadership"
            title="Senior Talent,"
            highlight="Hands-on Delivery"
            description="Our leadership team has shipped products for fintech, logistics and healthcare innovators. We build lean squads that stay close to outcomes."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 text-center"
              >
                <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${person.gradient} flex items-center justify-center text-white font-black text-lg`}>
                  {person.initials}
                </div>
                <p className="mt-4 font-display font-bold text-white">{person.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-slate-500">{person.role}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link to="/contact" className={primaryBtn}>Work With Us</Link>
            <Link to="/portfolio" className={secondaryBtn}>See Our Work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
