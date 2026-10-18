import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { site, socialLinks, whatsappUrl } from '../../config/site';
import { trackEvent } from '../../app/analytics';

/** Optional form backend (e.g. Formspree). Without it, the form opens the visitor's email app. */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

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
    lines: site.emails.map((email) => ({ text: email, href: `mailto:${email}` })),
    gradient: 'from-[#1a7fe8] to-[#7243f4]',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Call Us',
    lines: [{ text: site.phone.display, href: `tel:${site.phone.tel}` }],
    gradient: 'from-[#7243f4] to-[#e30ce4]',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Our Office',
    lines: site.address.map((text) => ({ text, href: null })),
    gradient: 'from-[#1fb2f3] to-[#38d1ff]',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Work Hours',
    lines: site.hours.map((text) => ({ text, href: null })),
    gradient: 'from-[#38d1ff] to-[#1fb2f3]',
  },
];

const Field = ({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={htmlFor} className="text-xs font-semibold text-slate-400 uppercase tracking-[0.1em]">{label}</label>
    {children}
    {error && (
      <motion.p
        id={`${htmlFor}-error`}
        role="alert"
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
  `w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-base sm:text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-200 focus:bg-white/[0.06] ${
    err
      ? 'border-rose-500/60 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
      : 'border-white/[0.08] focus:border-[#1a7fe8]/60 focus:ring-2 focus:ring-[#1a7fe8]/20'
  }`;

const emptyForm: FormState = { name: '', email: '', company: '', message: '' };

export default function Contact({ showHeader = true }: { showHeader?: boolean }) {
  const [form,     setForm]    = useState<FormState>(emptyForm);
  const [errors,   setErrors]  = useState<Errors>({});
  const [status,   setStatus]  = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    trackEvent('generate_lead', { method: CONTACT_ENDPOINT ? 'form' : 'email_app' });

    if (!CONTACT_ENDPOINT) {
      const subject = `Project enquiry from ${form.name}${form.company ? ` (${form.company})` : ''}`;
      const body = `${form.message}\n\n— ${form.name}\n${form.email}${form.company ? `\n${form.company}` : ''}`;
      window.location.href = `mailto:${site.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={`relative overflow-hidden ${showHeader ? 'py-24 lg:py-32' : 'pb-24 lg:pb-32'}`}>
      {/* Background */}
      <div className="absolute inset-0 bg-[#070511]">
        <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-[#1a7fe8]/[0.07] blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-[#38d1ff]/[0.05] blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1a7fe8]/30 bg-[#1a7fe8]/10 text-xs font-semibold text-[#7cc0ff] tracking-wide mb-4">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
            Get In Touch
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Let's Build Something{' '}
            <span className="bg-gradient-to-r from-[#1a7fe8] to-[#e30ce4] bg-clip-text text-transparent">
              Exceptional
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Tell us about your project. We respond within one business day.
          </p>
        </motion.div>
        )}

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
              {status === 'sent' || status === 'mailto' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1a7fe8] to-[#38d1ff] flex items-center justify-center mb-5 shadow-lg shadow-[#1a7fe8]/30">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    {status === 'sent' ? 'Message Sent!' : 'Almost there!'}
                  </h3>
                  <p className="text-slate-400 max-w-sm">
                    {status === 'sent'
                      ? 'Thanks for reaching out. Our team will get back to you within one business day.'
                      : `Your email app should open with your message ready — just hit send. If it didn't open, email us at ${site.emails[0]} or message us on WhatsApp.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => { setStatus('idle'); setForm(emptyForm); }}
                    className="mt-6 px-5 py-2.5 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-semibold text-slate-300 hover:text-white transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full Name *" htmlFor="contact-name" error={errors.name}>
                      <input
                        id="contact-name" name="name" aria-invalid={!!errors.name} type="text" placeholder="John Smith"
                        value={form.name} onChange={handleChange}
                        className={inputCls(errors.name)}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Email Address *" htmlFor="contact-email" error={errors.email}>
                      <input
                        id="contact-email" name="email" aria-invalid={!!errors.email} type="email" placeholder="you@company.com"
                        value={form.email} onChange={handleChange}
                        className={inputCls(errors.email)}
                        autoComplete="email"
                      />
                    </Field>
                  </div>
                  <Field label="Company (optional)" htmlFor="contact-company" error={errors.company}>
                    <input
                      id="contact-company" name="company" aria-invalid={!!errors.company} type="text" placeholder="Acme Corp"
                      value={form.company} onChange={handleChange}
                      className={inputCls(errors.company)}
                      autoComplete="organization"
                    />
                  </Field>
                  <Field label="Tell Us About Your Project *" htmlFor="contact-message" error={errors.message}>
                    <textarea
                      id="contact-message" name="message" aria-invalid={!!errors.message} rows={5}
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
                    <span className="absolute inset-0 bg-gradient-to-r from-[#1a7fe8] to-[#7243f4] group-hover:from-[#7243f4] group-hover:to-[#e30ce4] transition-all duration-400" />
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

                  {status === 'error' ? (
                    <p role="alert" className="text-center text-xs text-rose-400">
                      Something went wrong sending your message. Please email {site.emails[0]} or message us on WhatsApp.
                    </p>
                  ) : (
                    <p className="text-center text-xs text-slate-500">
                      No spam. No commitment. We'll respond within one business day.
                    </p>
                  )}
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

            {/* WhatsApp */}
            <a
              href={whatsappUrl()}
              onClick={() => trackEvent('whatsapp_click', { location: 'contact_section' })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.06] hover:bg-[#25D366]/[0.12] transition-all duration-200"
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#25D366] flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden="true">
                  <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.648 4.827 1.781 6.854L2 30l7.336-1.758A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.56 11.56 0 0 1-5.9-1.616l-.422-.252-4.354 1.044 1.067-4.24-.277-.438A11.6 11.6 0 1 1 16 27.6z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.1em] mb-1">Prefer WhatsApp?</p>
                <p className="text-sm text-slate-200">Chat with us instantly →</p>
              </div>
            </a>

            {/* Social links (shown once URLs are set in config/site.ts) */}
            {socialLinks.length > 0 && (
              <div className="p-5 rounded-2xl border border-white/[0.07] bg-white/[0.03]">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.1em] mb-3">Follow Our Work</p>
                <div className="flex gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-10 h-10 rounded-xl border border-white/[0.08] bg-white/[0.04] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d={s.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
