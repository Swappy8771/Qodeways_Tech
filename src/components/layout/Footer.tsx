import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { navLinks, site, socialLinks, whatsappUrl } from '../../config/site';

const services = [
  'Web Development',
  'Mobile Apps',
  'SaaS Solutions',
  'AI Integration',
  'Cloud Services',
  'UI/UX Design',
];

const linkCls = 'text-sm text-slate-500 hover:text-white transition-colors duration-200';

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden border-t border-white/[0.06]">
      {/* CTA Banner */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5e17eb] via-[#8439f6] to-[#e311e4]" />
        <div className="absolute inset-0 bg-[#070511]/40" />
        {/* Animated orbs */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-0 right-0 w-[40%] h-[200%] -translate-y-1/4 rounded-full bg-[#31c8fc]/30 blur-3xl"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Ready to Build Your Next Big Thing?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Join 120+ companies who trust {site.name} to turn ideas into world-class software.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 rounded-2xl bg-white text-[#5e17eb] font-display font-black text-sm hover:bg-slate-100 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Start a Project Today
              </Link>
              <Link
                to="/portfolio"
                className="px-8 py-4 rounded-2xl border-2 border-white/40 text-white font-display font-bold text-sm hover:border-white hover:bg-white/10 transition-all"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-[#04030d] pt-16 pb-24 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">

            {/* Brand col */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-flex items-center gap-3 mb-4">
                <span className="relative grid h-10 w-10 place-items-center rounded-xl overflow-hidden flex-shrink-0">
                  <span className="absolute inset-0 bg-gradient-to-br from-[#5e17eb] via-[#8439f6] to-[#e311e4]" />
                  <span className="relative z-10 text-base font-black text-white">Q</span>
                </span>
                <span className="font-display font-bold text-sm text-white">{site.shortName}</span>
              </Link>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">{site.tagline}</p>
              <div className="flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-slate-500 hover:text-[#25D366] hover:border-white/20 hover:bg-white/[0.08] transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 32 32">
                    <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.648 4.827 1.781 6.854L2 30l7.336-1.758A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.56 11.56 0 0 1-5.9-1.616l-.422-.252-4.354 1.044 1.067-4.24-.277-.438A11.6 11.6 0 1 1 16 27.6z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation col */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400 mb-4">Navigation</p>
              <ul className="space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkCls}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services col */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400 mb-4">Services</p>
              <ul className="space-y-2.5">
                {services.map((s) => (
                  <li key={s}>
                    <Link to="/services" className={linkCls}>{s}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact col */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400 mb-4">Contact</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#8439f6] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div className="flex flex-col gap-0.5">
                    {site.emails.map((email) => (
                      <a key={email} href={`mailto:${email}`} className={linkCls}>{email}</a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#8439f6] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${site.phone.tel}`} className={linkCls}>{site.phone.display}</a>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#8439f6] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-slate-500 leading-relaxed">
                    {site.address[0]},<br />{site.address[1]}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p className="text-xs text-slate-600">Made with care in Pune, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
