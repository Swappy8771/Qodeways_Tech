import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'Services',     href: '#services' },
  { label: 'Why Us',       href: '#why-us' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact',      href: '#contact' },
];

const services = [
  'Web Development',
  'Mobile Apps',
  'SaaS Solutions',
  'AI Integration',
  'Cloud Services',
  'UI/UX Design',
];

const socialLinks = [
  { label: 'GitHub',    path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
  { label: 'LinkedIn',  path: 'M6.5 8.5h-3v10h3v-10zM5 5.5a1.7 1.7 0 100 3.4A1.7 1.7 0 005 5.5zM20.5 13c0-2.7-1.4-4.1-3.5-4.1-1.6 0-2.3.9-2.7 1.6v-1.4h-3v10h3v-5.6c0-1.5.3-3 2.1-3 1.8 0 1.8 1.7 1.8 3.1v5.5h3.3V13z' },
  { label: 'Twitter/X', path: 'M5 4h3.6l4 5.4L17.3 4H20l-6 7.3L20.6 20H17l-4.5-6-4.7 6H5.3l6.4-8.1L5 4z' },
  { label: 'Dribbble',  path: 'M12 3a9 9 0 100 18A9 9 0 0012 3zm5.7 5.2a7.4 7.4 0 011.5 4.5 13.1 13.1 0 00-5-.2c-.1-.3-.2-.5-.3-.8a16.1 16.1 0 003.8-3.5zm-1.5-1.5a14.2 14.2 0 01-3.4 3.2 29.2 29.2 0 00-2.3-3.9 7.4 7.4 0 015.7.7zM8.7 6.7a31.2 31.2 0 012.4 4.1 13.9 13.9 0 01-5.7.8 7.5 7.5 0 013.3-4.9zM5.2 13.2h.3a16.6 16.6 0 006.2-1c.1.2.2.5.3.7a10.6 10.6 0 00-4.5 4.8 7.5 7.5 0 01-2.3-4.5zm2.6 6.1a8.6 8.6 0 014.2-4.4 25.1 25.1 0 011.1 3.9 7.4 7.4 0 01-5.3.5zm7.1-.9a27.4 27.4 0 00-1-3.5 12.2 12.2 0 014.2.3 7.6 7.6 0 01-3.2 3.2z' },
];

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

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
              Join 120+ companies who trust Qodeways Technology to turn ideas into world-class software.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => scrollTo('#contact')}
                className="px-8 py-4 rounded-2xl bg-white text-[#5e17eb] font-display font-black text-sm hover:bg-slate-100 transition-colors shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                Start a Project Today
              </button>
              <button
                onClick={() => scrollTo('#projects')}
                className="px-8 py-4 rounded-2xl border-2 border-white/40 text-white font-display font-bold text-sm hover:border-white hover:bg-white/10 transition-all"
              >
                View Our Work
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-[#04030d] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">

            {/* Brand col */}
            <div className="lg:col-span-1">
              <button onClick={() => scrollTo('#home')} className="flex items-center gap-3 mb-4">
                <span className="relative grid h-10 w-10 place-items-center rounded-xl overflow-hidden flex-shrink-0">
                  <span className="absolute inset-0 bg-gradient-to-br from-[#5e17eb] via-[#8439f6] to-[#e311e4]" />
                  <span className="relative z-10 text-base font-black text-white">Q</span>
                </span>
                <span className="font-display font-bold text-sm text-white">Qodeways</span>
              </button>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                We engineer high-performance web, mobile, and cloud products for ambitious teams worldwide.
              </p>
              <div className="flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-slate-600 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation col */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400 mb-4">Navigation</p>
              <ul className="space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => scrollTo(l.href)}
                      className="text-sm text-slate-500 hover:text-white transition-colors duration-200"
                    >
                      {l.label}
                    </button>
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
                    <button
                      onClick={() => scrollTo('#services')}
                      className="text-sm text-slate-500 hover:text-white transition-colors duration-200"
                    >
                      {s}
                    </button>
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
                    <a href="mailto:info@qodeways.com" className="text-sm text-slate-500 hover:text-white transition-colors">info@qodeways.com</a>
                    <a href="mailto:sales@qodeways.com" className="text-sm text-slate-500 hover:text-white transition-colors">sales@qodeways.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#8439f6] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+917397959142" className="text-sm text-slate-500 hover:text-white transition-colors">+91 739 7959 142</a>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#8439f6] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-slate-500 leading-relaxed">Pimpri-Chinchwad, Pune,<br />Maharashtra, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Qodeways Technology. All rights reserved.
            </p>
            <div className="flex items-center gap-5 text-xs text-slate-600">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
