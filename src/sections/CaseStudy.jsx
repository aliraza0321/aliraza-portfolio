import { useEffect } from "react";

function Detail({ title, children }) {
  return <section className="card p-5 md:p-6"><h2 className="mb-2 text-2xl text-ink">{title}</h2>{children}</section>;
}

export default function CaseStudy({ project }) {
  const isStreamlit = project.demo?.includes("streamlit.app");
  useEffect(() => {
    document.title = `${project.title} | Ali Raza`;
    return () => { document.title = "Ali Raza | AI Engineer & Full Stack Developer"; };
  }, [project.title]);

  return (
    <article className="mx-auto max-w-4xl px-5 py-24 md:px-8">
      <a className="text-base font-medium text-accent hover:underline" href="/#projects">← Back to projects</a>
      <h1 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">{project.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{project.description}</p>
      <div className="mt-8 grid gap-5">
        {project.problem && <Detail title="Problem"><p className="text-base leading-relaxed text-muted">{project.problem}</p></Detail>}
        {project.role && <Detail title="My role"><p className="text-base leading-relaxed text-muted">{project.role}. This was a team project.</p></Detail>}
        {project.flow && <Detail title="Architecture and how it works"><p className="mb-5 text-base text-muted">A high-level view of the main project flow.</p><ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{project.flow.map((step,index)=><li key={step} className="rounded-xl border border-accent/20 bg-gradient-accent-soft p-4 text-base font-medium text-ink"><span className="mb-2 block text-xs font-bold text-accent">STEP 0{index+1}</span>{step}</li>)}</ol></Detail>}
        {project.solution && <Detail title="Key decisions"><p className="text-base leading-relaxed text-muted">{project.solution}</p></Detail>}
        {project.development && <Detail title="Development"><p className="text-base leading-relaxed text-muted">{project.development}</p></Detail>}
        {project.setup && <Detail title="Run locally"><div className="space-y-4">{project.setup.map((step) => <div key={step.title}><h3 className="mb-2 text-base font-semibold text-ink">{step.title}</h3><pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>{step.commands}</code></pre></div>)}{project.setupNote && <p className="text-base leading-relaxed text-muted">{project.setupNote}</p>}</div></Detail>}
        {(project.security || project.reliability) && <Detail title="Security and reliability"><div className="space-y-2 text-base leading-relaxed text-muted">{project.security && <p>{project.security}</p>}{project.reliability && <p>{project.reliability}</p>}</div></Detail>}
        <Detail title="Stack"><div className="flex flex-wrap gap-2">{project.tags.map((tag)=><span key={tag} className="rounded-full border border-accent/15 bg-gradient-accent-soft px-3 py-1.5 text-sm text-accent">{tag}</span>)}</div></Detail>
        {project.improve && <Detail title="What I would improve next"><p className="text-base leading-relaxed text-muted"><span className="font-semibold text-ink">Draft for Ali’s approval:</span> {project.improve}</p></Detail>}
      </div>
      {isStreamlit && <p className="mt-6 rounded-xl border border-accent/15 bg-gradient-accent-soft px-4 py-3 text-sm leading-relaxed text-ink/75">This demo is hosted on Streamlit and may sleep after inactivity. If you see the wake-up screen, click “Yes, get this app back up!” and wait for the app to load.</p>}
      <div className="mt-6 flex flex-wrap gap-5 text-base font-semibold">{project.github && <a className="text-accent hover:underline" href={project.github} target="_blank" rel="noreferrer">Code ↗</a>}{project.demo && <a className="text-accent hover:underline" href={project.demo} target="_blank" rel="noreferrer">{isStreamlit ? "Open Streamlit demo ↗" : "Live demo ↗"}</a>}</div>
    </article>
  );
}
