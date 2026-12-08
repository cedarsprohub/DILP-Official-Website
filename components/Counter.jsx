'use client';

import { useEffect, useRef, useState } from 'react';

/* =========================================================================
   Counts up to its figure once the tile is well inside the viewport.

   The number is rendered at its final value on the server, so the figure is
   correct before any script runs and for anyone who has asked for less
   motion. The count only ever replaces a number that is already right.
   ========================================================================= */

export default function Counter({ to, className = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return undefined;

    let frame;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);

          const duration = 1100;
          let start = null;
          const step = (now) => {
            if (start === null) start = now;
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setValue(Math.round(to * eased));
            if (progress < 1) frame = requestAnimationFrame(step);
          };
          setValue(0);
          frame = requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
