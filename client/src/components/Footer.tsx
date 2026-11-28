export default function Footer() {
  // The current year, so it updates by itself every January
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-5xl border-t border-ink/15 px-6 py-8 dark:border-mist/15">
      <p className="text-sm text-ink/60 dark:text-mist/60">© {year} Athreya Shashidhara</p>
    </footer>
  );
}