const About = () => {
  return (
    <section className="space-y-12">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">About</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Engineering trust in every release</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Qodeways Technology is a software partner focused on clarity, velocity, and lasting impact. We
          combine product strategy, deep engineering, and operational excellence to help teams deliver
          critical platforms.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: 'Mission',
            body: 'Empower ambitious teams to launch resilient, human-centered software with confidence.',
          },
          {
            title: 'Vision',
            body: 'Be the most trusted engineering partner for digital leaders across industries.',
          },
          {
            title: 'Values',
            body: 'Transparency, craftsmanship, and a bias for measurable outcomes.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm text-slate-300">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Leadership</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Senior talent, hands-on delivery</h2>
            <p className="mt-3 text-slate-300">
              Our leadership team has shipped products for fintech, logistics, and healthcare innovators.
              We build lean squads that stay close to outcomes and iterate fast.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: 'Aarav Mehta', role: 'Founder & Product Strategy' },
              { name: 'Nisha Rao', role: 'Head of Engineering' },
              { name: 'Samir Khan', role: 'Cloud & DevOps Lead' },
              { name: 'Elena Park', role: 'Experience Design Lead' },
            ].map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4"
              >
                <p className="font-semibold text-white">{person.name}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
