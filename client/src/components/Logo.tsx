// "AS" logo: A in the normal text colour, S in gold.
// Both colours switch automatically with light/dark mode.
export default function Logo() {
  return (
    <span className="font-display text-3xl leading-none font-bold tracking-tighter transition group-hover:-translate-y-0.5">
      <span className="text-ink dark:text-mist">A</span>
      <span className="text-gold dark:text-gold-soft">S</span>
    </span>
  );
}