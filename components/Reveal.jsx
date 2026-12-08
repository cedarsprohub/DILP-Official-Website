'use client';

import { useEffect, useRef, useState } from 'react';

/* =========================================================================
   Lifts an element into place as it enters the viewport.

   `index` staggers siblings in a grid or a row, capped at 280ms so the last
   card in a long row does not lag behind the rest. Once an element has been
   revealed it stops being observed.
   ========================================================================= */

/* The hook behind the component, for the cases where the element that has
   to be revealed is one another client component already owns. */
export function useReveal(index = 0) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setVisible(true);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    className: `reveal ${visible ? 'is-visible' : ''}`,
    style: index > 0 ? { transitionDelay: `${Math.min(index * 70, 280)}ms` } : undefined,
  };
}

export default function Reveal({
  as: Tag = 'div',
  index = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const reveal = useReveal(index);

  return (
    <Tag
      ref={reveal.ref}
      className={`${reveal.className} ${className}`}
      style={reveal.style ? { ...reveal.style, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
