const Contact = () => {
  return (
    <section className="space-y-12">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Let us build your next platform</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Tell us about your product goals and we will respond within one business day.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="text-sm text-slate-300">
              Full name
              <input
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400"
                placeholder="Your name"
                type="text"
              />
            </label>
            <label className="text-sm text-slate-300">
              Email
              <input
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400"
                placeholder="you@company.com"
                type="email"
              />
            </label>
            <label className="text-sm text-slate-300 sm:col-span-2">
              Company
              <input
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400"
                placeholder="Company name"
                type="text"
              />
            </label>
            <label className="text-sm text-slate-300 sm:col-span-2">
              Project details
              <textarea
                className="mt-2 min-h-[140px] w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400"
                placeholder="Tell us about scope, timeline, and goals."
              />
            </label>
          </div>
          <button
            className="mt-6 w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 sm:w-auto"
            type="button"
          >
            Send message
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-sm text-slate-300">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Company info
            </p>
            <div className="mt-4 space-y-3">
              <p className="text-white">Qodeways Technology</p>
              <p>98 Parkway Avenue, Level 6</p>
              <p>Bengaluru, India</p>
              <p>hello@qodeways.com</p>
              <p>+91 90000 00000</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-sm text-slate-300">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Availability</p>
            <p className="mt-3">
              We are accepting new engagements for Q2. Discovery workshops can start within 7 days.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Map</p>
            <div className="mt-4 flex h-40 items-center justify-center rounded-2xl border border-dashed border-slate-700 text-xs uppercase tracking-[0.2em] text-slate-500">
              Map placeholder
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
