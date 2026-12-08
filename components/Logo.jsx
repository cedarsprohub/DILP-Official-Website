'use client';

import { useState } from 'react';
import Link from 'next/link';

/* =========================================================================
   The supplied wordmark is amber, so on the white header it sits on a
   brand-blue plate. On the dark footer it needs no plate.

   dilp-logo.png is the supplied mark trimmed to its ink: 186x68. If the file
   ever goes missing the text wordmark takes over, so the header never
   renders as an empty box.
   ========================================================================= */

export default function Logo({ inFooter = false, href = '/' }) {
  const [failed, setFailed] = useState(false);

  const plate = inFooter
    ? 'inline-flex items-center'
    : 'inline-flex items-center rounded-xl bg-blue-6 px-3 py-[7px] transition-colors duration-200 ease-(--ease-brand) group-hover/logo:bg-blue-5';

  const word = (
    <span
      className={`font-display font-extrabold leading-none tracking-[-0.6px] text-yellow-6 ${
        inFooter ? 'text-[26px]' : 'text-2xl'
      } ${failed ? 'block' : 'hidden'}`}
      aria-hidden="true"
    >
      DILP
    </span>
  );

  const mark = (
    <span className={plate}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={`w-auto ${inFooter ? 'h-8' : 'h-[30px]'} ${failed ? 'hidden' : ''}`}
        src="/assets/img/dilp-logo.png"
        width={186}
        height={68}
        alt="DILP"
        onError={() => setFailed(true)}
      />
      {word}
    </span>
  );

  if (!href) {
    return <div className="group/logo flex items-center gap-2.5">{mark}</div>;
  }

  return (
    <Link href={href} className="group/logo flex items-center gap-2.5" aria-label="DILP home">
      {mark}
    </Link>
  );
}
