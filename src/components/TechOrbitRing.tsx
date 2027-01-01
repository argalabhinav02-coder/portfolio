import { useEffect, useRef } from 'react';
import { TECH_ORBIT_ITEMS } from '../data/services';

export function TechOrbitRing() {
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = TECH_ORBIT_ITEMS.length;
    const radiusX = 186;
    const radiusZ = 92;
    const tiltY = 48;

    let angle = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const positionPills = (a: number) => {
      for (let i = 0; i < count; i++) {
        const el = pillRefs.current[i];
        if (!el) continue;

        const theta = a + (i / count) * Math.PI * 2;
        const x = Math.sin(theta) * radiusX;
        const z = Math.cos(theta) * radiusZ;
        // Airy tilted 3D ellipse so pills never collide tightly
        const y = -Math.cos(theta) * tiltY;

        // Depth normalization: -1 (back) to 1 (front)
        const depth = (z / radiusZ + 1) * 0.5;
        const scale = 0.78 + depth * 0.22;
        const opacity = 0.26 + Math.pow(depth, 1.15) * 0.74;
        const zIndex = Math.round(depth * 100);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    };

    positionPills(angle);
    if (reduced) return;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!pausedRef.current) {
        angle += dt * 0.36;
      }
      positionPills(angle);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="tech-orbit"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      aria-label="Verified technologies used across Viva Technologies initiatives"
    >
      <div className="tech-orbit__stage">
        {TECH_ORBIT_ITEMS.map((item, idx) => (
          <div
            key={item.name}
            ref={(el) => {
              pillRefs.current[idx] = el;
            }}
            className="tech-pill"
          >
            <span className="tech-pill__badge" style={{ color: item.accent }} aria-hidden="true">
              {item.shortLabel}
            </span>
            <span className="tech-pill__name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
