import { useState, type FormEvent } from 'react';

// Where the backend lives.
// On your laptop this is empty, so '/api/contact' goes through the Rsbuild proxy to localhost:5000.
// On Vercel it is your Render address (set as PUBLIC_API_URL in Vercel's settings).
const API_URL = import.meta.env.PUBLIC_API_URL ?? '';



type Status = 'idle' | 'sending' | 'sent' | 'error';
type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

// Small icons drawn in SVG, so no image files are needed
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <circle cx="6.2" cy="6.5" r="1.7" />
      <rect x="4.8" y="9.5" width="2.8" height="9.5" />
      <path d="M10.2 9.5h2.7v1.3c.5-.9 1.6-1.5 3-1.5 2.4 0 3.6 1.5 3.6 4.2V19h-2.8v-5c0-1.3-.5-2-1.6-2-1.2 0-2 .8-2 2.2V19h-2.9z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-5 w-5">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

const links = [
  { label: 'Email', href: 'mailto:athreyashashi11@gmail.com', icon: <MailIcon /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/athreya-shashidhara-74402b334', icon: <LinkedInIcon /> },
  { label: 'GitHub', href: 'https://github.com/as-45', icon: <GitHubIcon /> },
];

const inputClass =
  'mt-2 w-full rounded-lg border border-ink/20 bg-transparent px-4 py-3 text-base outline-none transition focus:border-ink dark:border-mist/20 dark:focus:border-mist';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)); // { name, email, message, website }

    setStatus('sending');
    setErrorMessage('');
    setFieldErrors({});

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('sent');
        form.reset();
        return;
      }

      // The backend sends { message, details?: [{ field, message }] } on errors
      const body = await response.json().catch(() => ({}));
      const errors: FieldErrors = {};
      for (const detail of body.details ?? []) errors[detail.field as keyof FieldErrors] = detail.message;
      setFieldErrors(errors);
      setErrorMessage(body.message ?? 'Something went wrong. Please try again.');
      setStatus('error');
    } catch {
      setErrorMessage('Could not reach the server. Please email me directly instead.');
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      {/* Heading row: same style as the other sections */}
      <div className="border-b border-ink/15 pb-6 dark:border-mist/15">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Connect with me</h2>
      </div>

      <div className="grid gap-12 pt-10 md:grid-cols-[1fr_1.4fr]">
        {/* LEFT: short note + direct links */}
        <div>
          <p className="text-[17px] leading-relaxed text-ink/80 dark:text-mist/80">
            Have an idea, or just want to say hi? I'm always available through mail.
          </p>
                    {/* Icon buttons: only the icon shows; the name appears when you hover */}
          <div className="mt-8 flex gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream dark:border-mist/20 dark:hover:border-mist dark:hover:bg-mist dark:hover:text-night"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT: the form */}
        {status === 'sent' ? (
          <div className="self-start rounded-xl border border-ink/15 p-8 dark:border-mist/15">
            <h3 className="font-display text-2xl font-semibold">Thanks — message sent.</h3>
            <p className="mt-2 text-ink/70 dark:text-mist/70">I’ll get back to you at the email you gave.</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-6 cursor-pointer text-sm font-medium underline underline-offset-4"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <label className="block text-sm font-medium">
              Name
              <input name="name" type="text" autoComplete="name" required maxLength={100} className={inputClass} />
              {fieldErrors.name && <span className="mt-1 block text-sm text-red-700 dark:text-red-400">{fieldErrors.name}</span>}
            </label>

            <label className="block text-sm font-medium">
              Email
              <input name="email" type="email" autoComplete="email" required className={inputClass} />
              {fieldErrors.email && <span className="mt-1 block text-sm text-red-700 dark:text-red-400">{fieldErrors.email}</span>}
            </label>

            <label className="block text-sm font-medium">
              Message
              <textarea name="message" rows={5} required minLength={10} maxLength={5000} className={`${inputClass} resize-y`} />
              {fieldErrors.message && <span className="mt-1 block text-sm text-red-700 dark:text-red-400">{fieldErrors.message}</span>}
            </label>

            {/* Honeypot: hidden from people, but spam bots fill it in. The backend drops those messages. */}
            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {status === 'error' && <p className="text-sm text-red-700 dark:text-red-400">{errorMessage}</p>}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60 dark:bg-mist dark:text-night"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}