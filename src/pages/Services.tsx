const Services = () => {
  return (
    <section className="space-y-12">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Services</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Modern engineering for modern teams</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Qodeways Technology delivers end-to-end product execution with senior engineering, delivery
          leadership, and platform thinking baked in.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {[
          {
            title: 'Product Engineering',
            items: [
              'Greenfield and legacy rebuilds for SaaS platforms',
              'API architecture, scalability, and performance tuning',
              'Frontend engineering with React and modern UI systems',
            ],
          },
          {
            title: 'Cloud & DevOps',
            items: [
              'Cloud migration strategy and execution',
              'Infrastructure as code and CI/CD automation',
              'Observability, uptime SLAs, and incident response playbooks',
            ],
          },
          {
            title: 'UX & Digital Experience',
            items: [
              'Design systems and multi-product consistency',
              'Rapid prototyping and usability validation',
              'Conversion-focused journeys and accessibility',
            ],
          },
          {
            title: 'Data & AI Enablement',
            items: [
              'Analytics instrumentation and dashboards',
              'ETL pipelines and data warehouse modeling',
              'AI-assisted workflows, copilots, and search',
            ],
          },
        ].map((service) => (
          <div
            key={service.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{service.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {service.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Delivery model
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Dedicated squads built around your KPIs</h2>
            <p className="mt-3 text-slate-300">
              We align product, engineering, and design into a focused team with weekly outcomes, clear
              metrics, and full transparency.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-sm text-slate-300">
            <p className="font-semibold text-white">Tech stack highlights</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Terraform'].map((item) => (
                <div key={item} className="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
