'use client';

import { useEffect } from 'react';

/* =========================================================================
   Anchor scrolling that clears the sticky header.

   A link to #give would otherwise land with its heading tucked under the
   header. One delegated listener on the document covers every in-page link
   on every route, including ones React adds later, which the old site's
   per-link listeners could not.
   ========================================================================= */

export default function AnchorScroll() {
  useEffect(() => {
    const onClick = (event) => {
      /* Let the browser handle anything the page has its own plans for. */
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute('href');
      if (!id || id === '#') return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();

      const header = document.querySelector('header');
      const offset = header ? header.offsetHeight + 12 : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      const reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
