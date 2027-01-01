import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../animations/gsapConfig';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+-';

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export function ScrambleText({ text, className = '', durationMs = 620 }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let played = false;

    const runScramble = () => {
      if (played) return;
      played = true;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        const revealCount = Math.floor(progress * text.length);

        let next = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '·' || ch === ',' || ch === '(' || ch === ')' || i < revealCount) {
            next += ch;
          } else {
            next += GLYPHS[(i * 7 + Math.floor(now / 36)) % GLYPHS.length];
          }
        }
        setDisplay(next);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(text);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: runScramble,
    });

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
    };
  }, [text, durationMs]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  );
}
