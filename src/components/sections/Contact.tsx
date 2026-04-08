import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';

type FormState = { name: string; email: string; company: string; message: string };
type Errors    = Partial<FormState>;

const validate = (f: FormState): Errors => {
  const e: Errors = {};
  if (!f.name.trim())                    e.name    = 'Name is required.';
  if (!f.email.trim())                   e.email   = 'Email is required.';
  else if (!/\S+@\S+\.\S+/.test(f.email)) e.email  = 'Enter a valid email address.';
  if (!f.message.trim())                 e.message = 'Tell us about your project.';
  else if (f.message.trim().length < 20) e.message = 'Please add a bit more detail (20+ chars).';
  return e;
};

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email Us',
    lines: [
      { text: 'info@qodeways.com',  href: 'mailto:info@qodeways.com' },
      { text: 'sales@qodeways.com', href: 'mailto:sales@qodeways.com' },
    ],
    gradient: 'from-[#5e17eb] to-[#8439f6]',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Call Us',
    lines: [
      { text: '+91 739 7959 142', href: 'tel:+917397959142' },
    ],
    gradient: 'from-[#8439f6] to-[#e311e4]',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Our Office',
    lines: [
      { text: 'Pimpri-Chinchwad, Pune', href: null },
      { text: 'Maharashtra, India', href: null },
    ],
    gradient: 'from-[#5cacd4] to-[#31c8fc]',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Work Hours',
    lines: [
      { text: 'Mon – Fri: 9:00 – 19:00', href: null },
      { text: 'Saturday: 9:00 – 16:00',  href: null },
    ],
    gradient: 'from-[#31c8fc] to-[#5cacd4]',
  },
];

const Field = ({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-slate-400 uppercase tracking-[0.1em]">{label}</label>
    {children}
    {error && (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs text-rose-400"
      >
        {error}
      </motion.p>
    )}
  </div>
);

const inputCls = (err?: string) =>
  `w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-200 focus:bg-white/[0.06] ${
    err
      ? 'border-rose-500/60 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
      : 'border-white/[0.08] focus:border-[#5e17eb]/60 focus:ring-2 focus:ring-[#5e17eb]/20'
  }`;

export default function Contact() {
  const [form,     setForm]    = useState<FormState>({ name: '', email: '', company: '', message: '' });
  const [errors,   setErrors]  = useState<Errors>({});
  const [status,   setStatus]  = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('sending');
    // Simulate async send
    setTimeout(() => setStatus('sent'), 1800);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#070511]">
        <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-[#5e17eb]/[0.07] blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-[#31c8fc]/[0.05] blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#5e17eb]/30 bg-[#5e17eb]/10 text-xs font-semibold text-[#a57af3] tracking-wide mb-4">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Get In Touch
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Let's Build Something{' '}
            <span className="bg-gradient-to-r from-[#5e17eb] to-[#e311e4] bg-clip-text text-transparent">
              Exceptional
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Tell us about your project. We respond within one business day.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="lg:col-span-3"
          >
            <div className="relative rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 sm:p-9">
              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5e17eb] to-[#31c8fc] flex items-center justify-center mb-5 shadow-lg shadow-[#5e17eb]/30">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400 max-w-sm">
                    Thanks for reaching out. Our team will get back to you within one business day.
                  </p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', email: '', company: '', message: '' }); }}
                    className="mt-6 px-5 py-2.5 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-semibold text-slate-300 hover:text-white transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full Name *" error={errors.name}>
                      <input
                        name="name" type="text" placeholder="John Smith"
                        value={form.name} onChange={handleChange}
                        className={inputCls(errors.name)}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Email Address *" error={errors.email}>
                      <input
                        name="email" type="email" placeholder="you@company.com"
                        value={form.email} onChange={handleChange}
                        className={inputCls(errors.email)}
                        autoComplete="email"
                      />
                    </Field>
                  </div>
                  <Field label="Company (optional)" error={errors.company}>
                    <input
                      name="company" type="text" placeholder="Acme Corp"
                      value={form.company} onChange={handleChange}
                      className={inputCls(errors.company)}
                      autoComplete="organization"
                    />
                  </Field>
                  <Field label="Tell Us About Your Project *" error={errors.message}>
                    <textarea
                      name="message" rows={5}
                      placeholder="What are you building? What's your timeline and budget?"
                      value={form.message} onChange={handleChange}
                      className={`${inputCls(errors.message)} resize-none`}
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative w-full py-4 rounded-2xl font-display font-bold text-sm text-white overflow-hidden transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#5e17eb] to-[#8439f6] group-hover:from-[#8439f6] group-hover:to-[#e311e4] transition-all duration-400" />
                    <span className="relative flex items-center justify-center gap-2">
                      {status === 'sending' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
                          </svg>
                        </>
                      )}
                    </span>
                  </button>

                  <p className="text-center text-xs text-slate-600">
                    No spam. No commitment. We'll respond within 24 hours.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* ── Contact info ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {contactInfo.map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-4 p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-200"
              >
                <div className={`flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white`}>
                  {c.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.1em] mb-1">{c.label}</p>
                  {c.lines.map((line) =>
                    line.href ? (
                      <a key={line.text} href={line.href} className="block text-sm text-slate-300 hover:text-white transition-colors leading-relaxed">
                        {line.text}
                      </a>
                    ) : (
                      <p key={line.text} className="text-sm text-slate-300 leading-relaxed">{line.text}</p>
                    )
                  )}
                </div>
              </div>
            ))}

            {/* Availability */}
            <div className="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05]">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-[0.1em]">Currently Available</p>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                We have bandwidth for 2–3 new projects this quarter. Don't wait — let's talk about yours.
              </p>
            </div>

            {/* Social links */}
            <div className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03]">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.1em] mb-3">Follow Our Work</p>
              <div className="flex gap-3">
                {[
                  { label: 'GitHub',   path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
                  { label: 'LinkedIn', path: 'M6.5 8.5h-3v10h3v-10zM5 5.5a1.7 1.7 0 100 3.4A1.7 1.7 0 005 5.5zM20.5 13c0-2.7-1.4-4.1-3.5-4.1-1.6 0-2.3.9-2.7 1.6v-1.4h-3v10h3v-5.6c0-1.5.3-3 2.1-3 1.8 0 1.8 1.7 1.8 3.1v5.5h3.3V13z' },
                  { label: 'Twitter/X', path: 'M5 4h3.6l4 5.4L17.3 4H20l-6 7.3L20.6 20H17l-4.5-6-4.7 6H5.3l6.4-8.1L5 4z' },
                  { label: 'Dribbble', path: 'M12 3a9 9 0 100 18A9 9 0 0012 3zm5.7 5.2a7.4 7.4 0 011.5 4.5 13.1 13.1 0 00-5-.2c-.1-.3-.2-.5-.3-.8a16.1 16.1 0 003.8-3.5zm-1.5-1.5a14.2 14.2 0 01-3.4 3.2 29.2 29.2 0 00-2.3-3.9 7.4 7.4 0 015.7.7zM8.7 6.7a31.2 31.2 0 012.4 4.1 13.9 13.9 0 01-5.7.8 7.5 7.5 0 013.3-4.9zM5.2 13.2h.3a16.6 16.6 0 006.2-1c.1.2.2.5.3.7a10.6 10.6 0 00-4.5 4.8 7.5 7.5 0 01-2.3-4.5zm2.6 6.1a8.6 8.6 0 014.2-4.4 25.1 25.1 0 011.1 3.9 7.4 7.4 0 01-5.3.5zm7.1-.9a27.4 27.4 0 00-1-3.5 12.2 12.2 0 014.2.3 7.6 7.6 0 01-3.2 3.2z' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
