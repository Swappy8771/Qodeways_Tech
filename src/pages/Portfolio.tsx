const Portfolio = () => {
  return (
    <section className="space-y-12">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Portfolio</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Case studies that prove velocity</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          We partner with product leaders to deliver measurable business outcomes. Here is a snapshot of
          recent engagements.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: 'Fintech Lending Suite',
            challenge: 'Manual underwriting stalled approvals for high-growth lending teams.',
            solution: 'Realtime scoring engine with automated workflow orchestration.',
            outcome: 'Approval time reduced from days to minutes, 62% faster decisions.',
          },
          {
            title: 'Logistics Command Center',
            challenge: 'Disconnected carrier data caused shipment delays and missed SLAs.',
            solution: 'Unified tracking platform with live optimization and alerts.',
            outcome: 'On-time delivery improved by 28% in the first quarter.',
          },
          {
            title: 'Healthcare Experience Hub',
            challenge: 'Patient engagement lagged due to fragmented clinical systems.',
            solution: 'HIPAA-ready portal with messaging, scheduling, and insights.',
            outcome: 'Engagement rose 3.4x and support tickets dropped 41%.',
          },
        ].map((project) => (
          <div
            key={project.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{project.title}</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p>
                <span className="text-white">Challenge:</span> {project.challenge}
              </p>
              <p>
                <span className="text-white">Solution:</span> {project.solution}
              </p>
              <p>
                <span className="text-white">Outcome:</span> {project.outcome}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10 text-center">
        <h2 className="text-3xl font-semibold text-white">Want a deeper walkthrough?</h2>
        <p className="mt-3 text-slate-300">
          We can share detailed architecture diagrams, product KPIs, and outcomes on request.
        </p>
        <button className="mt-6 rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white">
          Request portfolio
        </button>
      </div>
    </section>
  );
};

export default Portfolio;
