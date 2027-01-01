import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { EASINGS } from '../animations/easings';

interface SplitTextProps {
  text: string;
  as?: 'h2' | 'h3' | 'p' | 'span';
  mode?: 'mask' | 'blur';
  className?: string;
  triggerOnce?: boolean;
}

export function SplitText({
  text,
  as = 'h2',
  mode = 'mask',
  className = '',
  triggerOnce = true,
}: SplitTextProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const chars = el.querySelectorAll('.split-char');
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      if (mode === 'blur') {
        gsap.fromTo(
          chars,
          { opacity: 0.15, filter: 'blur(9px)', y: 10 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.48,
            stagger: 0.016,
            ease: EASINGS.linkOut,
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: triggerOnce,
            },
          }
        );
      } else {
        gsap.fromTo(
          chars,
          { yPercent: 108, opacity: 0.15 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.016,
            ease: EASINGS.reveal,
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: triggerOnce,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [text, mode, triggerOnce]);

  const Tag = as;
  const words = text.split(' ');

  return (
    <Tag ref={rootRef as React.RefObject<never>} className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="split-word" aria-hidden="true">
          {Array.from(word).map((ch, cIdx) => (
            <span key={`${ch}-${cIdx}`} className={mode === 'mask' ? 'split-char-mask' : undefined}>
              <span className="split-char">{ch}</span>
            </span>
          ))}
          {wIdx < words.length - 1 ? <span className="split-char">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
