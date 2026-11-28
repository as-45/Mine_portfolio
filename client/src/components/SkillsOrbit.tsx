import { skillRings } from '../data/skills';

// How each ring looks, from the centre outwards
const ringStyles = [
  'border-accent bg-accent text-cream dark:border-accent-soft dark:bg-accent-soft dark:text-night',
  'border-accent/60 bg-cream text-accent dark:border-accent-soft/60 dark:bg-night dark:text-accent-soft',
  'border-gold/70 bg-cream text-ink dark:border-gold-soft/70 dark:bg-night dark:text-mist',
  'border-ink/20 bg-cream text-ink/80 dark:border-mist/20 dark:bg-night dark:text-mist/80',
];



const SIZE = 820; // width and height of the whole orbit, in px
const RADII = [120, 200, 280, 360]; // distance of each ring from the centre

export default function SkillsOrbit() {
  const centre = SIZE / 2;

  return (
    <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
      {/* Dashed circles (the tracks) */}
      {RADII.map((r) => (
        <div
          key={r}
          className="absolute rounded-full border border-dashed border-ink/15 dark:border-mist/15"
          style={{ width: r * 2, height: r * 2, left: centre - r, top: centre - r }}
        />
      ))}

      {/* Word in the middle */}
      <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-3xl font-bold tracking-tight text-accent dark:text-accent-soft">Skills</span>
      </div>

      {/* Skill pills, spread evenly around each ring */}
      {skillRings.map((ring, ringIndex) =>
        ring.items.map((skill, i) => {
          // Turn each ring a little, so pills on different rings don't line up
          const angle = (i / ring.items.length) * Math.PI * 2 + ringIndex * 0.35;
          const x = centre + Math.cos(angle) * RADII[ringIndex];
          const y = centre + Math.sin(angle) * RADII[ringIndex];

          return (
            <span
              key={skill}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-default rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap shadow-sm transition hover:z-10 hover:scale-110 hover:shadow-md ${ringStyles[ringIndex]}`}
              style={{ left: x, top: y }}
            >
              {skill}
            </span>
          );
        }),
      )}
    </div>
  );
}