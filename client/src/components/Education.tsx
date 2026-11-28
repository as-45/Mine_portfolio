import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      {/* Heading row: same style as "Selected work" */}
      <div className="border-b border-ink/15 pb-6 dark:border-mist/15">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Education</h2>
      </div>

      {/* One row per school */}
      {education.map((item) => (
        <article
          key={item.school}
          className="grid gap-4 border-b border-ink/10 py-8 md:grid-cols-[160px_1fr_auto] md:items-baseline dark:border-mist/10"
        >
          {/* LEFT: dates and city */}
          <div className="text-sm">
            <div className="font-medium">{item.when}</div>
            <div className="mt-1 opacity-60">{item.place}</div>
          </div>

          {/* MIDDLE: school, degree, extra note */}
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{item.school}</h3>
            <p className="mt-1 text-[17px] text-ink/80 dark:text-mist/80">{item.degree}</p>
            {item.note && <p className="mt-2 text-sm text-ink/60 dark:text-mist/60">{item.note}</p>}
          </div>

          {/* RIGHT: score */}
          {item.score && <div className="font-display text-lg font-semibold md:text-right">{item.score}</div>}
        </article>
      ))}
    </section>
  );
}