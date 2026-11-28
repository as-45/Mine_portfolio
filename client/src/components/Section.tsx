import type { ReactNode } from 'react';

type SectionProps = {
  id: string; // used by the navbar links (#about, #projects, ...)
  title: string;
  children?: ReactNode;
};

// An empty page section with a heading. We'll fill each one later.
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto min-h-screen max-w-5xl scroll-mt-24 px-6 py-24">
      <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}