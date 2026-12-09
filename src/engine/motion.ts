import { useEffect, useRef, useState } from 'react';

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export interface SpringValue {
  value: number;
  /** Units per second; useful for secondary motion such as a swinging pan. */
  velocity: number;
}

/**
 * A damped spring that chases `target`. It starts at rest on the first target,
 * so things only move when the target changes. With reduced motion it jumps.
 */
export function useSpring(target: number, stiffness = 140, damping = 12): SpringValue {
  const sim = useRef({ x: target, v: 0 });
  const [out, setOut] = useState<SpringValue>({ value: target, velocity: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) {
      sim.current = { x: target, v: 0 };
      setOut({ value: target, velocity: 0 });
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const s = sim.current;
      const accel = -stiffness * (s.x - target) - damping * s.v;
      s.v += accel * dt;
      s.x += s.v * dt;
      if (Math.abs(s.x - target) < 0.005 && Math.abs(s.v) < 0.02) {
        sim.current = { x: target, v: 0 };
        setOut({ value: target, velocity: 0 });
        return;
      }
      setOut({ value: s.x, velocity: s.v });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, stiffness, damping]);

  return out;
}
