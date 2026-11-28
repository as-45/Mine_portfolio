import { achievements } from '../data/achievements';

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      {/* Heading row: same style as the other sections */}
      <div className="border-b border-ink/15 pb-6 dark:border-mist/15">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Achievements</h2>
      </div>

      {/* One row per achievement */}
      {achievements.map((item) => (
        <article
          key={item.title}
          className="grid gap-4 border-b border-ink/10 py-8 md:grid-cols-[160px_1fr_auto] md:items-baseline dark:border-mist/10"
        >
          {/* LEFT: date and organiser */}
          <div className="text-sm">
            <div className="font-medium">{item.when}</div>
            <div className="mt-1 opacity-60">{item.where}</div>
          </div>

          {/* MIDDLE: title and detail */}
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink/70 dark:text-mist/70">{item.detail}</p>
          </div>

          {/* RIGHT: result (gold for a win, grey for participation) */}
          <div
            className={`font-display text-lg font-semibold md:text-right ${
              item.highlight ? 'text-gold dark:text-gold-soft' : 'text-ink/50 dark:text-mist/50'
            }`}
          >
            {item.result}
          </div>
        </article>
      ))}
    </section>
  );
}