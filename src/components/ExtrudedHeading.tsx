import { useEffect, useRef, useState, useCallback, type CSSProperties } from 'react';

interface ExtrudedHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'div';
  className?: string;
  maxFontPx?: number;
  minFontPx?: number;
  interactive?: boolean;
  magnify?: boolean;
  fitToWidth?: boolean;
  ariaLabel?: string;
}

export function ExtrudedHeading({
  text,
  as = 'h1',
  className = '',
  maxFontPx = 280,
  minFontPx = 38,
  interactive = true,
  magnify = false,
  fitToWidth = true,
  ariaLabel,
}: ExtrudedHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLElement>(null);
  const [fontSize, setFontSize] = useState<number>(maxFontPx);

  // Fit single-line Anton text cleanly inside container width
  const measureFit = useCallback(() => {
    const container = containerRef.current;
    const el = textRef.current;
    if (!fitToWidth || !container || !el) return;

    const available = container.clientWidth;
    if (available <= 0) return;

    const probeSize = 100;
    const prevFontSize = el.style.fontSize;
    el.style.fontSize = `${probeSize}px`;
    const naturalWidth = el.scrollWidth;
    el.style.fontSize = prevFontSize;

    if (naturalWidth > 0) {
      // Reserve slight margin for horizontal 3D extrusion shadow
      const targetWidth = available * 0.965;
      const computed = Math.max(minFontPx, Math.min(maxFontPx, (targetWidth / naturalWidth) * probeSize));
      setFontSize(Math.floor(computed * 10) / 10);
    }
  }, [fitToWidth, maxFontPx, minFontPx]);

  useEffect(() => {
    measureFit();
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measureFit);
    });
    if (containerRef.current) ro.observe(containerRef.current);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(measureFit);
      }
    });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [measureFit, text]);

  // Smooth mouse-tracking 3D tilt + 4-layer stepped solid accent extrusion
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const characters = Array.from(el.querySelectorAll<HTMLElement>('.extruded-char'));

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const applyShadow = (dx: number, dy: number, rx: number, ry: number) => {
      const scale = Math.max(0.32, fontSize / 200);
      const stepX = dx * scale;
      const stepY = dy * scale;
      const layers = [
        { m: 1, a: '100%' },
        { m: 2, a: '76%' },
        { m: 3, a: '52%' },
        { m: 4, a: '28%' },
      ];
      const shadow = layers
        .map(
          ({ m, a }) =>
            `${(stepX * m).toFixed(2)}px ${(stepY * m).toFixed(2)}px 0px color-mix(in srgb, var(--accent) ${a}, transparent)`
        )
        .join(', ');

      el.style.textShadow = shadow;
      el.style.transform = `perspective(${Math.round(Math.max(580, fontSize * 9))}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    // Resting stepped extrusion matching reference screenshot
    const restDx = -2.6;
    const restDy = 2.8;
    applyShadow(restDx, restDy, 0, 0);

    if (!interactive || reduced) return;

    let targetX = restDx;
    let targetY = restDy;
    let targetRx = 0;
    let targetRy = 0;
    let curX = restDx;
    let curY = restDy;
    let curRx = 0;
    let curRy = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      curRx += (targetRx - curRx) * 0.12;
      curRy += (targetRy - curRy) * 0.12;

      applyShadow(curX, curY, curRx, curRy);

      const settled =
        Math.abs(targetX - curX) < 0.02 &&
        Math.abs(targetY - curY) < 0.02 &&
        Math.abs(targetRx - curRx) < 0.02 &&
        Math.abs(targetRy - curRy) < 0.02;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (magnify && e.pointerType !== 'touch') {
        const radius = 150;
        characters.forEach((character) => {
          const rect = character.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
          character.style.transform = `scale(${(1 + proximity * 0.3).toFixed(3)}, ${(1 + proximity * 0.6).toFixed(3)})`;
        });
      }

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.55, 240)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.55, 240)));

      targetX = -nx * 5.2 - 0.6;
      targetY = -ny * 4.8 + 1.2;
      targetRx = -ny * 5.5;
      targetRy = nx * 6.5;
      startLoop();
    };

    const onLeave = () => {
      characters.forEach((character) => {
        character.style.transform = 'scale(1, 1)';
      });
      targetX = restDx;
      targetY = restDy;
      targetRx = 0;
      targetRy = 0;
      startLoop();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [fontSize, interactive, magnify]);

  const Tag = as;
  const style: CSSProperties = {
    fontSize: `${fontSize}px`,
  };

  return (
    <div ref={containerRef} className={`extruded-wrap ${className}`}>
      <Tag
        ref={textRef as React.RefObject<never>}
        className="extruded-text"
        style={style}
        aria-label={ariaLabel ?? text}
      >
        {Array.from(text).map((character, index) => (
          <span className="extruded-char" key={`${character}-${index}`} aria-hidden="true">
            {character}
          </span>
        ))}
      </Tag>
    </div>
  );
}
