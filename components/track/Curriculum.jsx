'use client';

import { useId, useState } from 'react';
import { pad } from '@/lib/site';

/* =========================================================================
   The module list on a track page.

   One panel open at a time, the first open to begin with. Entries arrive in
   two shapes: [title, weeks, bullets] on the drafted tracks, and
   [title, bullets] on the tracks taken from a curriculum PDF, which assigns
   its modules no week ranges.
   ========================================================================= */

export default function Curriculum({ entries }) {
  const base = useId();
  const [open, setOpen] = useState(0);

  return (
    <div className="flex w-full flex-col gap-3">
      {entries.map((entry, i) => {
        const title = entry[0];
        const weeks = Array.isArray(entry[2]) ? entry[1] : null;
        const outcomes = Array.isArray(entry[2]) ? entry[2] : entry[1];
        const panelId = `${base}-module-${i + 1}`;
        const shown = open === i;

        return (
          <div
            key={title}
            className={`overflow-hidden rounded-[18px] border border-hairline-2 transition-[background-color,border-color] duration-[250ms] ease-(--ease-brand) hover:border-blue-2 ${
              shown ? 'bg-surface-tint' : 'bg-white'
            }`}
          >
            <button
              type="button"
              /* The type here is inherited from the shared accordion head.
                 Every child sets its own, but it is what a child that did
                 not would fall back to. */
              className="flex w-full items-center justify-between gap-5 px-[26px] py-6 text-left font-display text-[15px] font-semibold text-black w760:flex-wrap w760:gap-2.5 w760:p-5"
              aria-expanded={shown}
              aria-controls={panelId}
              onClick={() => setOpen(shown ? -1 : i)}
            >
              <span className="flex min-w-0 items-baseline gap-3.5 w760:gap-2.5">
                <span className="flex-none font-display text-[15px] font-extrabold text-blue-6">
                  {pad(i + 1)}
                </span>
                <span className="font-display text-[19px] font-bold text-dark w760:text-[17px]">
                  {title}
                </span>
              </span>

              <span className="flex flex-none items-center gap-[18px] w760:w-full w760:justify-between">
                {weeks ? (
                  <span className="text-xs font-bold tracking-[0.6px] whitespace-nowrap text-blue-6">
                    {weeks}
                  </span>
                ) : null}
                <span
                  className={`flex-none font-body text-lg font-semibold transition-[color,transform] duration-[300ms] ease-(--ease-brand) ${
                    shown ? 'rotate-180 text-blue-6' : 'text-ink-soft'
                  }`}
                  aria-hidden="true"
                >
                  {shown ? '\u2013' : '+'}
                </span>
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              className={`grid transition-[grid-template-rows] duration-[340ms] ease-(--ease-brand) ${
                shown ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <ul className="flex flex-col gap-3 px-[26px] pb-[26px] w760:px-5 w760:pb-[22px]">
                  {outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3 text-[15px] leading-[1.55] text-text-8">
                      <span aria-hidden="true" className="flex-none font-bold text-blue-6">
                        &ndash;
                      </span>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
