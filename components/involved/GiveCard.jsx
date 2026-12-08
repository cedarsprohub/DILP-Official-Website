'use client';

import { useState } from 'react';
import Button from '@/components/Button';
import { useReveal } from '@/components/Reveal';

/* =========================================================================
   One currency on "Give now".

   Picking an amount only rewrites the Paystack link; nothing is charged
   here and no card detail ever reaches this page. "Any amount" leaves the
   query off entirely, so Paystack's own page asks for the figure. A
   currency with no payment link yet renders as plain text and a disabled
   button rather than a dead link.
   ========================================================================= */

const SYMBOL_FILL = {
  ngn: 'bg-blue-pale text-blue-6',
  usd: 'bg-mint-1 text-mint-ink',
};

const AMOUNT =
  'inline-block rounded-[var(--radius-pill)] border px-4 py-[9px] font-display text-[14px] font-bold ' +
  'whitespace-nowrap transition-[border-color,background-color,color] duration-200 ease-(--ease-brand)';

export default function GiveCard({ card, url, index = 0 }) {
  /* The empty string is "Any amount", which is where the card starts. */
  const [chosen, setChosen] = useState('');
  const reveal = useReveal(index);

  const options = [...card.amounts.map((a) => [a, a.replace(/,/g, '')]), ['Any amount', '']];
  const href = chosen ? `${url}?amount=${Number(chosen) * 100}` : url;

  return (
    <article
      ref={reveal.ref}
      style={reveal.style}
      className={`${reveal.className} flex flex-col gap-[22px] rounded-3xl border border-hairline-2 bg-white p-8 transition-[transform,box-shadow] duration-[250ms] ease-(--ease-brand) hover:-translate-y-1 hover:shadow-[var(--shadow-md)] w760:gap-[18px] w760:p-6`}
    >
      <div className="flex items-start gap-[18px]">
        <span
          aria-hidden="true"
          className={`grid size-13 flex-none place-items-center rounded-[14px] font-display text-2xl leading-none font-extrabold ${SYMBOL_FILL[card.key]}`}
        >
          {card.symbol}
        </span>
        <div>
          <h3 className="font-display text-[22px] leading-[1.25] font-extrabold text-ink">
            {card.label}
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.45] text-text-7">{card.blurb}</p>
        </div>
      </div>

      <ul className="flex list-none flex-wrap gap-2.5">
        {options.map(([label, value]) => {
          const any = value === '';
          /* With no payment link there is nothing to choose, so the card
             highlights nothing at all, "Any amount" included. */
          const selected = Boolean(url) && value === chosen;
          /* Border style and the fill are each written once, so neither
             depends on which utility Tailwind happens to emit last. */
          const look = selected
            ? `${any ? 'border-solid' : ''} border-blue-6 bg-blue-6 text-white`
            : `${any ? 'border-dashed' : ''} border-hairline-2 bg-surface-tint text-ink-soft`;

          return (
            <li key={label}>
              {url ? (
                <button
                  type="button"
                  className={`${AMOUNT} ${look} cursor-pointer hover:border-blue-2 hover:bg-blue-pale`}
                  onClick={() => setChosen(value)}
                >
                  {any ? label : `${card.symbol}${label}`}
                </button>
              ) : (
                <span className={`${AMOUNT} ${look}`}>
                  {any ? label : `${card.symbol}${label}`}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {url ? (
        <Button
          href={href}
          variant="blue"
          size="enquiry"
          className="mt-auto w-full"
          target="_blank"
          rel="noopener noreferrer"
        >
          Give in {card.code} &nbsp;&rarr;
        </Button>
      ) : (
        <span
          role="link"
          aria-disabled="true"
          className="mt-auto inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-text-2 px-6 py-4 font-body text-[14px] font-bold tracking-[0.2px] whitespace-nowrap text-text-7"
        >
          {card.code} link coming soon
        </span>
      )}

      <p className="text-center text-[13px] font-medium text-text-6">{card.note}</p>
    </article>
  );
}
