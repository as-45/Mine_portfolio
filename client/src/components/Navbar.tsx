import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import Bot from './Bot';
// The menu items. "href" must match the id of a section on the page.
const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-cream/70 backdrop-blur-md dark:border-mist/10 dark:bg-night/70">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Left: small signature, takes you back to the top */}
                {/* Left: tappable robot, then logo + name (takes you back to the top) */}
        <div className="flex items-center gap-3">
          <Bot />
          <a href="#home" aria-label="Back to top" className="group flex items-center gap-3">
            <Logo />
            <span className="font-display hidden text-sm font-semibold tracking-tight sm:block">Athreya Shashidhara</span>
          </a>
        </div>

        {/* Right: menu links + light/dark button */}
        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm font-medium text-ink/75 transition-colors hover:text-ink dark:text-mist/75 dark:hover:text-mist"
                >
                  {link.label}
                  {/* Teal underline that grows on hover */}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full dark:bg-accent-soft" />
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}