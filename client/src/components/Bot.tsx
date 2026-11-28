import { useEffect, useRef, useState } from 'react';

// What the bot says — one per tap, in order
const MESSAGES = ['Hi there! 👋', 'Thanks for visiting!', 'Projects are below ↓', 'Built with React + TS', 'Say hi in Contact!'];

// A tiny robot to the left of the logo. It blinks on its own every few seconds.
// Tap it: it jumps, waves, its antenna lights up, and it says something in a small bubble.
export default function Bot() {
  const [taps, setTaps] = useState(0); // changes on every tap, restarting the animations
  const [message, setMessage] = useState<string | null>(null); // bubble text (null = hidden)
  const next = useRef(0); // which message comes next
  const hideTimer = useRef<number | undefined>(undefined);

  // Clear the timer if the component is removed
  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const handleTap = () => {
    setTaps((t) => t + 1);
    setMessage(MESSAGES[next.current]);
    next.current = (next.current + 1) % MESSAGES.length;

    // Hide the bubble 1.8 seconds after the last tap
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setMessage(null), 1800);
  };

  const playing = taps > 0;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleTap}
        aria-label="Say hi to the robot"
        title="Tap me"
        className="block cursor-pointer text-ink dark:text-mist"
      >
        <svg key={taps} viewBox="0 0 40 40" className={`h-9 w-9 overflow-visible ${playing ? 'bot-jump' : ''}`}>
          {/* Antenna + bulb (lights up gold on tap) */}
          <line x1="20" y1="10" x2="20" y2="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="4" r="2.5" className={`fill-accent dark:fill-accent-soft ${playing ? 'bot-bulb' : ''}`} />

          {/* Head */}
          <rect x="8" y="10" width="24" height="18" rx="6" fill="currentColor" />
          {/* Face screen (same colour as the page) */}
          <rect x="11" y="13" width="18" height="12" rx="4" className="fill-cream dark:fill-night" />
          {/* Eyes (blink on their own) */}
          <g className="bot-blink">
            <circle cx="16" cy="18.5" r="2" className="fill-accent dark:fill-accent-soft" />
            <circle cx="24" cy="18.5" r="2" className="fill-accent dark:fill-accent-soft" />
          </g>
          {/* Smile */}
          <path d="M16.5 22 q3.5 2.5 7 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />

          {/* Body */}
          <rect x="13" y="29" width="14" height="8" rx="3" fill="currentColor" />

          {/* Left arm (still) */}
          <line x1="13" y1="31" x2="9" y2="35" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Right arm (waves on tap). The outer group moves the shoulder point to (27, 31), so the arm turns around the shoulder */}
          <g transform="translate(27 31)">
            <g className={playing ? 'bot-wave' : ''}>
              <line x1="0" y1="0" x2="5" y2="5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </button>

      {/* Speech bubble under the robot */}
      {message && (
        <div
          key={message}
          className="bot-bubble absolute top-full left-0 mt-2 rounded-xl bg-ink px-3 py-1.5 text-xs font-medium whitespace-nowrap text-cream shadow-lg dark:bg-mist dark:text-night"
        >
          {message}
        </div>
      )}
    </div>
  );
}