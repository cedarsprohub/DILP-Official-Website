/* The section heading on a track page: a touch tighter than the home
   page's, and it sits on blue in the capstone band. */

const BASE =
  'flex flex-wrap items-baseline gap-3 font-display text-[38px] leading-[1.15] font-extrabold ' +
  'w980:text-[32px] w760:gap-2 w760:text-[27px]';

export function trackHeadingClass(onBlue = false, extra = '') {
  return `${BASE} ${onBlue ? 'text-white' : 'text-dark'} ${extra}`.trim();
}

export function TrackAccent({ onBlue = false, children }) {
  return <span className={onBlue ? 'text-yellow-6' : 'text-blue-6'}>{children}</span>;
}
