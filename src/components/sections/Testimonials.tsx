import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    quote:
      "Qodeways completely transformed our approach to software delivery. They accelerated our MVP timeline by 3 months and the engineering quality was exceptional. It genuinely felt like working with a world-class in-house team.",
    name: 'Sarah Chen',
    role: 'VP of Product',
    company: 'FinServe Capital',
    initials: 'SC',
    gradient: 'from-[#5e17eb] to-[#8439f6]',
    rating: 5,
  },
  {
    quote:
      "We evaluated 12 agencies before choosing Qodeways. The difference was the caliber of their senior team and their transparency. They flagged risks before they became problems and delivered a platform that unified all 12 of our carriers without breaking a sweat.",
    name: 'Marcus Williams',
    role: 'CTO',
    company: 'LogiTrack Systems',
    initials: 'MW',
    gradient: 'from-[#31c8fc] to-[#5cacd4]',
    rating: 5,
  },
  {
    quote:
      "The HIPAA-compliant platform they built for us became our flagship product. Their understanding of both technical requirements and user experience in healthcare was something we hadn't found anywhere else.",
    name: 'Dr. Priya Mehta',
    role: 'Chief Digital Officer',
    company: 'HealthHub Inc.',
    initials: 'PM',
    gradient: 'from-[#e311e4] to-[#8439f6]',
    rating: 5,
  },
  {
    quote:
      "Reliable, proactive, and deeply technical. Six months in and they operate as a true extension of our team — not just a vendor. The post-launch support has been outstanding. I can't recommend them highly enough.",
    name: 'James O\'Brien',
    role: 'Founder & CEO',
    company: 'EduFlow Learning',
    initials: 'JO',
    gradient: 'from-[#8439f6] to-[#31c8fc]',
    rating: 5,
  },
];

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit:   (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40, scale: 0.97 }),
};

export default function Testimonials() {
  const [[current, dir], setPage] = useState([0, 0]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback(
    (newDir: number) => {
      setPage(([curr]) => [
        (curr + newDir + testimonials.length) % testimonials.length,
        newDir,
      ]);
    },
    []
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => paginate(1), 5000);
    return () => clearInterval(id);
  }, [paused, paginate]);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0719]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[60%] rounded-full bg-[#5e17eb]/[0.08] blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#5cacd4]/30 bg-[#5cacd4]/10 text-xs font-semibold text-[#6fd8fd] tracking-wide mb-4">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Client Stories
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Words From{' '}
            <span className="bg-gradient-to-r from-[#5cacd4] to-[#8439f6] bg-clip-text text-transparent">
              Our Clients
            </span>
          </h2>
        </motion.div>

        {/* Testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          {/* Quote card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 sm:p-10 md:p-14 min-h-[280px]">
            {/* Big quote mark */}
            <div className="absolute top-6 left-8 text-8xl font-serif text-white/[0.05] leading-none select-none">
              "
            </div>

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={current}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg sm:text-xl text-slate-200 leading-relaxed font-medium mb-8">
                  "{t.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-black text-base flex-shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-display font-bold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage([i, i > current ? 1 : -1])}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-6 h-2 bg-gradient-to-r from-[#5e17eb] to-[#e311e4]'
                      : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => paginate(-1)}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
                aria-label="Previous testimonial"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => paginate(1)}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
                aria-label="Next testimonial"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
        >
          {[
            { value: '96/100', label: 'Average NPS Score' },
            { value: '4.9 ★',  label: 'Clutch Rating' },
            { value: '100%',   label: 'On-Time Delivery' },
            { value: '3yr+',   label: 'Avg. Client Tenure' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-4">
              <p className="font-display font-black text-lg bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
