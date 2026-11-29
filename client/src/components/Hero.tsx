export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-6 pt-28 pb-20 md:grid-cols-[1.3fr_1fr] md:gap-8 lg:gap-14"
    >
      {/* LEFT: who I am + actions */}
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink/60 dark:text-mist/60">
          Final-year Computer Science · PES University, Bangalore
        </p>

        {/* Name */}
        <h1 className="font-comic mt-12 mb-10 leading-tight font-bold">
          <span className="block text-3xl md:text-4xl">Hi, I’m</span>
          <span className="block text-4xl text-accent md:text-5xl dark:text-accent-soft">Athreya Shashidhara</span>
        </h1>

        {/* Tagline */}
        <p className="mt-2 text-lg text-ink/75 md:text-xl dark:text-mist/75">
          <b className="font-semibold text-ink dark:text-mist">Curious</b> by nature,{' '}
          <b className="font-semibold text-accent dark:text-accent-soft">Engineer</b> by mindset.
        </p>

        {/* Short line on what I work on */}
        <p className="mt-3 max-w-lg leading-relaxed text-ink/65 dark:text-mist/65">
          I build Fullstack systems and AI agents — APIs, databases, and LLM-powered tools that actually ship.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="/resume.pdf"
            download="Athreya_Shashidhara_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:opacity-90 dark:bg-mist dark:text-night"
          >
            Download résumé
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
            </svg>
          </a>
          <a
            href="#projects"
            className="rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold transition hover:border-ink dark:border-mist/25 dark:hover:border-mist"
          >
            View my work
          </a>
        </div>
      </div>

      {/* RIGHT: my photo as a rounded card */}
      <div className="flex min-w-0 justify-center md:justify-end">
        <img
          src="/me-bg.jpg"
          alt="Athreya Shashidhara"
          className="aspect-[4/5] w-[260px] rounded-3xl object-cover shadow-xl ring-1 ring-ink/10 sm:w-[320px] dark:ring-mist/10"
        />
      </div>

      {/* Small hint to scroll */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-ink/50 md:flex dark:text-mist/50"
      >
        Scroll
        <span className="scroll-hint">↓</span>
      </a>
    </section>
  );
}