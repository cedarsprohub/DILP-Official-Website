'use client';

import { useId, useState } from 'react';

/* =========================================================================
   The accordion behind "Why choose DILP" and both FAQ lists.

   `single` keeps one panel open at a time. The panel animates on
   grid-template-rows rather than height, so it opens to whatever the copy
   needs without anyone measuring it.

   Two dresses: `joined` is one bordered block with hairlines between the
   rows, `cards` is separate bordered cards with a gap.
   ========================================================================= */

const VARIANTS = {
  joined: {
    list: 'w-full overflow-hidden rounded-[20px] border border-text-2',
    item:
      'border-t border-text-1 transition-colors duration-[250ms] ease-(--ease-brand) first:border-t-0',
    open: 'bg-text-1',
    closed: '',
    head: 'px-[22px] py-5 font-display text-[15px] font-semibold text-black',
    body: 'px-[22px] pb-5 text-[13px] leading-[23px] text-text-8',
  },
  cards: {
    list: 'flex w-full flex-col gap-3',
    item:
      'overflow-hidden rounded-2xl border border-blue-1 transition-[background-color,border-color] ' +
      'duration-[250ms] ease-(--ease-brand) hover:border-blue-2',
    open: 'bg-surface-soft',
    closed: 'bg-white',
    head: 'px-6 py-5 font-alt text-base leading-[1.4] font-semibold text-ink',
    body: 'px-6 pb-5 text-sm leading-[1.5] font-medium text-text-8',
  },
  /* The same cards, dressed for "Get involved": the question switches to
     Nunito Sans at 700 and the answer is a size larger and a shade lighter,
     which is all .support-faq ever overrode. */
  support: {
    list: 'flex w-full flex-col gap-3',
    item:
      'overflow-hidden rounded-2xl border border-blue-1 transition-[background-color,border-color] ' +
      'duration-[250ms] ease-(--ease-brand) hover:border-blue-2',
    open: 'bg-surface-soft',
    closed: 'bg-white',
    head: 'px-6 py-5 font-body text-base leading-[1.4] font-bold text-ink',
    body: 'px-6 pb-5 text-base leading-[1.5] font-medium text-text-7',
  },
};

export default function Accordion({
  items,
  variant = 'joined',
  single = true,
  openFirst = true,
  className = '',
}) {
  const base = useId();
  const [open, setOpen] = useState(() => (openFirst ? [0] : []));
  const v = VARIANTS[variant] || VARIANTS.joined;

  const toggle = (i) => {
    setOpen((current) => {
      const already = current.includes(i);
      if (single) return already ? [] : [i];
      return already ? current.filter((n) => n !== i) : [...current, i];
    });
  };

  return (
    <div className={`${v.list} ${className}`}>
      {items.map((item, i) => {
        const panelId = `${base}-panel-${i}`;
        const shown = open.includes(i);

        return (
          <div key={item.question} className={`${v.item} ${shown ? v.open : v.closed}`}>
            <button
              type="button"
              className={`flex w-full items-center justify-between gap-4 text-left ${v.head}`}
              aria-expanded={shown}
              aria-controls={panelId}
              onClick={() => toggle(i)}
            >
              {item.question}
              <span
                className={`flex-none font-body text-lg font-semibold transition-[color,transform] duration-[300ms] ease-(--ease-brand) ${
                  shown ? 'rotate-180 text-blue-6' : 'text-ink-soft'
                }`}
                aria-hidden="true"
              >
                {shown ? '\u2013' : '+'}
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
                <p className={v.body}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
