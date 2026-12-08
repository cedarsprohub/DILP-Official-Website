'use client';

import { useEffect, useState } from 'react';

/* =========================================================================
   The WhatsApp share link.

   The href carries the headline from the server, so the link works before
   any script runs; once it does, the page's own address is appended, which
   is what the old script did.
   ========================================================================= */

export default function ShareLink({ title, children, className = '' }) {
  const [href, setHref] = useState(`https://wa.me/?text=${encodeURIComponent(title)}`);

  useEffect(() => {
    setHref(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`);
  }, [title]);

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
