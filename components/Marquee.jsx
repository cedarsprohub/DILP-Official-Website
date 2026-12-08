/* =========================================================================
   A strip that scrolls forever. The track is rendered twice so the -100%
   loop is seamless; the old site cloned it in JavaScript, which meant the
   strip was half-empty until the script ran.

   The keyframes live in globals.css: a Tailwind utility cannot express an
   infinite linear animation whose duration is set per instance.
   ========================================================================= */

export default function Marquee({ duration = 42, reverse = false, className = '', children }) {
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''} ${className}`}>
      <div className="marquee__track" style={{ '--marquee-duration': `${duration}s` }}>
        {children}
      </div>
      <div className="marquee__track" style={{ '--marquee-duration': `${duration}s` }} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
