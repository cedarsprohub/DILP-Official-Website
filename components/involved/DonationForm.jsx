'use client';

import { useRef, useState } from 'react';
import Button from '@/components/Button';
import { PARTNERSHIPS_EMAIL } from '@/lib/site';

/* =========================================================================
   The donation enquiry.

   There is no server, so the form composes the message and hands it to the
   reader's own mail client, already addressed. Nothing is posted anywhere
   and no payment detail is asked for; the Paystack cards above take actual
   gifts. An anchor click opens the mail client more reliably than setting
   location.href, and leaves the page where it is.
   ========================================================================= */

const FIELD = 'flex flex-col gap-2';
const LABEL = 'text-sm font-semibold text-ink';
const INPUT =
  'w-full rounded-xl border border-blue-1 bg-white p-4 font-body text-base text-ink ' +
  'placeholder:text-text-6 focus:border-blue-5 focus:outline-2 focus:outline-offset-1 focus:outline-blue-5';

const CONTRIBUTIONS = [
  'Financial support',
  'Equipment or connectivity',
  'Mentorship or coaching',
  'Opportunity pathways',
  'Something else',
];

/* The confirmation sits outside the rounded panel, not inside its grid, so
   this component owns the panel and takes the left-hand column as children
   rather than being dropped into a grid the page builds. */
export default function DonationForm({ children }) {
  /* null until the form has been sent: an empty name would otherwise be
     indistinguishable from never having submitted. */
  const [sent, setSent] = useState(null);
  const panelRef = useRef(null);

  const onSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const get = (k) => (data.get(k) || '').toString().trim();
    const or = (v) => v || 'Not given';

    const lines = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      `Organisation: ${or(get('organisation'))}`,
      `Contribution type: ${get('contribution')}`,
      `Proposed contribution: ${or(get('amount'))}`,
      '',
      get('message') || '(no additional notes)',
    ];

    const href =
      `mailto:${PARTNERSHIPS_EMAIL}` +
      `?subject=${encodeURIComponent('Donation enquiry: DILP')}` +
      `&body=${encodeURIComponent(lines.join('\n'))}`;

    const link = document.createElement('a');
    link.href = href;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSent(get('name'));
    /* The panel is only in the tree once there is something to say, so the
       scroll waits for React to put it there. */
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };

  return (
    <>
      <div className="grid grid-cols-[600fr_720fr] overflow-hidden rounded-[28px] w1120:grid-cols-[minmax(0,1fr)]">
        {children}

        <form
        className="flex flex-col gap-[22px] bg-white p-11 w760:p-7"
        onSubmit={onSubmit}
      >
        <div className="flex flex-col gap-2.5">
          <h2 className="font-display text-[28px] font-extrabold text-ink">Start your donation</h2>
          <p className="text-base leading-[1.4] font-medium text-text-7">
            For pledges, recurring gifts and corporate donations. To give straight away, use{' '}
            <a href="#give" className="text-blue-6">
              Give now
            </a>{' '}
            above.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w760:grid-cols-1">
          <label className={FIELD}>
            <span className={LABEL}>Full name</span>
            <input type="text" name="name" placeholder="Your name" autoComplete="name" required className={INPUT} />
          </label>
          <label className={FIELD}>
            <span className={LABEL}>Email address</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              className={INPUT}
            />
          </label>
        </div>

        <label className={FIELD}>
          <span className={LABEL}>Organisation (optional)</span>
          <input
            type="text"
            name="organisation"
            placeholder="Organisation name"
            autoComplete="organization"
            className={INPUT}
          />
        </label>

        <label className={FIELD}>
          <span className={LABEL}>I&rsquo;d like to contribute</span>
          {/* The old stylesheet meant to give this a blue fill, a blue
              border and a chevron, but it wrote them on `.enquiry__select`
              (0,1,0) while `.enquiry select` (0,1,1) sets background,
              border and font just above. The select therefore shipped plain
              white with no chevron, and `appearance: none` was the only
              declaration of its own that survived. Reproduced here rather
              than corrected, so the rebuild changes nothing on its own;
              it is worth fixing deliberately. */}
          <select name="contribution" className={`${INPUT} appearance-none`}>
            {CONTRIBUTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className={FIELD}>
          <span className={LABEL}>Proposed contribution (optional)</span>
          <input
            type="text"
            name="amount"
            placeholder={"Amount, currency or items you’d like to give"}
            className={INPUT}
          />
        </label>

        <label className={FIELD}>
          <span className={LABEL}>Anything you&rsquo;d like us to know? (optional)</span>
          <textarea
            name="message"
            rows={3}
            placeholder={"Tell us what you have in mind…"}
            className={`${INPUT} min-h-24 resize-y leading-[1.4]`}
          />
        </label>

        <Button type="submit" variant="blue" size="enquiry" className="w-full">
          Send donation enquiry &nbsp;&rarr;
        </Button>

        <p className="text-sm leading-[1.4] font-medium text-text-7">
          Discuss donation arrangements with the DILP team before making a contribution. No payment
          details are collected here.
        </p>
        </form>
      </div>

      {sent !== null ? (
        <p
          ref={panelRef}
          role="status"
          className="mt-5 rounded-xl border border-mint-1 bg-[#f1fbf6] px-[18px] py-3.5 text-sm leading-[1.5] text-mint-ink"
        >
          Thank you, {sent.split(' ')[0] || 'and thank you'}. Your enquiry is now open in your email
          app, addressed to{' '}
          <a href={`mailto:${PARTNERSHIPS_EMAIL}`} className="font-bold text-inherit underline">
            {PARTNERSHIPS_EMAIL}
          </a>
          . Press send there to reach the DILP team. If nothing opened, email that address directly.
        </p>
      ) : null}
    </>
  );
}
