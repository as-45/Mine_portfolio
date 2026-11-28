import { projects } from '../data/projects';

// Small "how it works" diagram: boxes joined by arrows
function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
      {steps.map((step, i) => (
        <span key={step} className="flex items-center gap-1.5">
          <span className="rounded border border-ink/20 px-2 py-1 dark:border-mist/20">{step}</span>
          {i < steps.length - 1 && <span className="opacity-40">→</span>}
        </span>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      {/* Heading row */}
      <div className="flex items-end justify-between border-b border-ink/15 pb-6 dark:border-mist/15">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Selected work</h2>
        <a
          href="https://github.com/as-45"
          target="_blank"
          rel="noreferrer"
          className="text-sm opacity-70 underline-offset-4 hover:underline"
        >
          All repositories ↗
        </a>
      </div>

      {/* One row per project */}
      {projects.map((project) => (
        <article
          key={project.title}
          className="grid gap-6 border-b border-ink/10 py-10 md:grid-cols-[160px_1fr] dark:border-mist/10"
        >
          {/* LEFT: when, what kind, links */}
          <div className="text-sm">
            <div className="font-medium">{project.when}</div>
            <div className="mt-1 opacity-60">{project.kind}</div>
            <div className="mt-4 flex gap-4">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink dark:decoration-mist/30 dark:hover:decoration-mist"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: title, summary, bullets, tech, diagram */}
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{project.title}</h3>
            <p className="mt-2 text-[17px] text-ink/80 dark:text-mist/80">{project.summary}</p>

            {project.points.length > 0 && (
              <ul className="mt-4 space-y-1.5 text-[15px] text-ink/70 dark:text-mist/70">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold dark:bg-gold-soft" />
                    {point}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm opacity-60">{project.tech.join(' · ')}</div>
              {project.flow && <Flow steps={project.flow} />}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}