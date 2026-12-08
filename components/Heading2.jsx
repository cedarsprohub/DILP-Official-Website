/* =========================================================================
   The section heading used across the site: one phrase in brand blue, the
   rest in ink. `stack` puts the two lines one above the other, `center`
   centres them.

   The class string is exported on its own because most of these headings
   are wrapped in <Reveal>, which needs a plain tag name rather than a
   component (a server component cannot hand a function to a client one).
   ========================================================================= */

const LAYOUTS = {
  inline: 'flex-row flex-wrap items-center gap-2.5',
  stack: 'flex-col items-start gap-1',
  center: 'flex-col items-center gap-0.5 text-center',
};

const BASE =
  'flex font-display leading-[1.15] font-extrabold tracking-[-1px] text-ink w760:tracking-[-0.6px]';

/* The default size ramp. A section that sets its own sizes replaces this
   wholesale rather than appending, because two text-* utilities on one
   element are settled by Tailwind's own stylesheet order, not by where
   they sit in the class string. */
const SCALE = 'text-[38px] w1700up:text-[42px] w980:text-[32px] w760:text-[27px]';

export function heading2Class(layout = 'inline', extra = '', scale = SCALE) {
  return `${BASE} ${scale} ${LAYOUTS[layout] || LAYOUTS.inline} ${extra}`.trim();
}

export default function Heading2({ layout = 'inline', className = '', children, ...rest }) {
  return (
    <h2 className={heading2Class(layout, className)} {...rest}>
      {children}
    </h2>
  );
}

/* The blue half of a heading. */
export function Accent({ children }) {
  return <span className="text-blue-6">{children}</span>;
}
