import { useEffect, useRef, useState } from 'react';
import { gsap } from '../animations/gsapConfig';

interface CountUpStatProps {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  source: string;
}

export function CountUpStat({ value, suffix, decimals = 0, label, source }: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const obj = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(
        obj,
        { n: 0 },
        {
          n: value,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
          onUpdate: () => {
            setCurrent(obj.n);
          },
          onComplete: () => {
            setCurrent(value);
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [value]);

  const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();

  return (
    <div ref={ref} className="stat-item">
      <p className="stat-item__value">
        <span className="stat-item__num">{formatted}</span>
        <span>{suffix}</span>
      </p>
      <p className="stat-item__label">{label}</p>
      <p className="stat-item__source">{source}</p>
    </div>
  );
}
