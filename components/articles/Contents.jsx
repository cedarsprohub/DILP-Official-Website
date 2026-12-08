'use client';

import { useEffect, useState } from 'react';

/* =========================================================================
   The list of sections beside an article, highlighting whichever one is on
   screen. The first entry is marked before any script runs, so the list
   never renders without a current item.
   ========================================================================= */

export default function Contents({ items }) {
  const [current, setCurrent] = useState(items[0][1]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-120px 0px -70% 0px' }
    );

    items.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      className="flex flex-col gap-[18px] border-b border-text-2 pb-7"
      aria-label="In this article"
    >
      <span className="text-sm font-semibold text-blue-6">IN THIS ARTICLE</span>
      {items.map(([label, id]) => (
        <a
          key={id}
          href={`#${id}`}
          className={`text-sm transition-colors duration-[180ms] ease-(--ease-brand) hover:text-blue-6 ${
            id === current ? 'text-blue-6' : 'text-text-7'
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
