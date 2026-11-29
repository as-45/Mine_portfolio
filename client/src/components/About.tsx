import SkillsOrbit from './SkillsOrbit';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center">
        {/* LEFT: text */}
        <div className="max-w-md">
          <h2 className="font-display text-sm font-semibold tracking-widest text-accent uppercase dark:text-accent-soft">
            About me
          </h2>

          

          {/* Second line in handwriting */}
          <p className="font-script mt-4 text-4xl font-bold text-accent dark:text-accent-soft">
            I turn ideas into systems, and curiosity into code.
          </p>

          {/* Paragraph */}
          <p className="mt-6 text-lg leading-relaxed text-ink/80 dark:text-mist/80">
            I'm a Computer Science student passionate about{' '}
            <b className="font-semibold text-ink dark:text-mist">Fullstack engineering</b>,{' '}
            <b className="font-semibold text-ink dark:text-mist">system design</b>, and{' '}
            <b className="font-semibold text-ink dark:text-mist">Generative AI</b>. I enjoy exploring how things work
            under the hood, building scalable applications, and experimenting with new technologies.
          </p>
        </div>

        {/* RIGHT: the skills orbit */}
        <SkillsOrbit />
      </div>
    </section>
  );
}