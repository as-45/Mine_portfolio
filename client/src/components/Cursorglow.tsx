import { useEffect, useRef } from 'react';

// A soft glow that follows the mouse. The normal arrow stays as it is.
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on computers with a real mouse (phones and tablets have no pointer)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const glow = glowRef.current;
    if (!glow) return;

    // Where the mouse is (target) and where the glow is drawn right now
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    // Mouse moved: remember the new spot and show the glow
    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.style.opacity = '1';
    };

    // Mouse left the window: fade the glow out
    const onLeave = () => {
      glow.style.opacity = '0';
    };

    // Every frame, move the glow 15% of the way to the mouse, so it trails smoothly
    const tick = () => {
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    frame = requestAnimationFrame(tick);

    // Clean up if the component is removed
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={glowRef} aria-hidden="true" className="cursor-glow" />;
}