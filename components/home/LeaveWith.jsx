import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';

/* =========================================================================
   What you leave with.

   Each card carries its own illustration, drawn in that card's accent. The
   artwork is inline SVG rather than an <img> so the hover motion can reach
   the parts inside it: the code retypes itself, the lens travels to the real
   problem, one figure steps up, the clock runs, the bars climb, the loose
   parts snap together.

   The choreography lives in globals.css under .dc-*. It is keyframes,
   stroke-dashoffset and per-card custom properties, none of which a utility
   class can express. The card's accent colour, scale factor and number
   colour come from the .dc--1 … .dc--6 classes there.
   ========================================================================= */

const CARD =
  'group/card flex flex-col gap-4 overflow-hidden rounded-[22px] p-6 ' +
  'transition-[transform,box-shadow] duration-[250ms] ease-(--ease-brand) ' +
  'hover:-translate-y-1 hover:shadow-[var(--shadow-md)] develop-card';

const ART = 'develop-card__art relative mt-auto h-[132px] overflow-hidden rounded-2xl bg-white/[0.62]';

export default function LeaveWith() {
  return (
    <section className="bg-white" id="leave-with">
      <div className="shell flex flex-col items-center gap-10 py-20 w760:py-14">
        <Reveal as="h2" className={heading2Class()}>
          <span>What you</span> <Accent>leave with</Accent>
        </Reveal>

        <div className="grid w-full grid-cols-3 gap-5 w1120:grid-cols-2 w760:grid-cols-1">
        <Reveal
          as="article"
          index={0}
          className={`${CARD} dc--1`}
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-alt text-xl leading-[1.4] font-semibold">Digital Capability</h3>
            <p className="text-[13px] leading-[22px] opacity-[0.82]">You finish knowing the tools your track runs on well enough to use them without a tutorial open.</p>
          </div>

          <div className={ART} aria-hidden="true">
            <svg className="dc-art dc-art--1" viewBox="0 0 140 132" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
            <circle className="dc-halo" cx="70" cy="66" r="46"/>
            <g className="dc-in">
            <rect className="dc-screen" x="40" y="38" width="60" height="46" rx="7"/>
            <rect className="dc-screen-bar" x="40" y="38" width="60" height="11" rx="5.5"/>
            <circle className="dc-screen-dot" cx="48" cy="43.5" r="2"/>
            <circle className="dc-screen-dot" cx="55" cy="43.5" r="2"/>
            <rect className="dc-line dc-line--1" x="47" y="57" width="31" height="4" rx="2"/>
            <rect className="dc-line dc-line--2" x="47" y="66" width="44" height="4" rx="2"/>
            <rect className="dc-line dc-line--3" x="47" y="75" width="22" height="4" rx="2"/>
            <rect className="dc-stand" x="63" y="84" width="14" height="9" rx="2"/>
            <rect className="dc-base" x="52" y="93" width="36" height="5" rx="2.5"/>
            </g>
            </svg>
            <span className="develop-card__num">01</span>
          </div>
        </Reveal>

        <Reveal
          as="article"
          index={1}
          className={`${CARD} dc--2`}
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-alt text-xl leading-[1.4] font-semibold">Innovation & Problem-Solving</h3>
            <p className="text-[13px] leading-[22px] opacity-[0.82]">Most problems people bring you are described wrong. You learn to find the real one before you start building.</p>
          </div>

          <div className={ART} aria-hidden="true">
            <svg className="dc-art dc-art--2" viewBox="0 0 140 132" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
            <circle className="dc-halo" cx="70" cy="66" r="46"/>
            <g className="dc-in">
            <circle className="dc-seed" cx="46" cy="44" r="4.5"/>
            <circle className="dc-seed" cx="94" cy="42" r="4.5"/>
            <circle className="dc-seed" cx="44" cy="88" r="4.5"/>
            <circle className="dc-seed" cx="96" cy="90" r="4.5"/>
            <circle className="dc-seed dc-seed--key" cx="70" cy="66" r="7"/>
            <g className="dc-lens">
            <circle className="dc-lens-ring" cx="70" cy="66" r="19"/>
            <path className="dc-lens-handle" d="M83.5 79.5L96 92"/>
            </g>
            </g>
            </svg>
            <span className="develop-card__num">02</span>
          </div>
        </Reveal>

        <Reveal
          as="article"
          index={2}
          className={`${CARD} dc--3`}
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-alt text-xl leading-[1.4] font-semibold">Leadership & Character</h3>
            <p className="text-[13px] leading-[22px] opacity-[0.82]">You get put in charge of something small, and you find out what you do when the team disagrees with you.</p>
          </div>

          <div className={ART} aria-hidden="true">
            <svg className="dc-art dc-art--3" viewBox="0 0 140 132" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
            <circle className="dc-halo" cx="70" cy="66" r="46"/>
            <g className="dc-in">
            <g className="dc-person dc-person--l">
            <circle cx="42" cy="72" r="8"/>
            <path d="M30 96a12 12 0 0 1 24 0z"/>
            </g>
            <g className="dc-person dc-person--r">
            <circle cx="98" cy="72" r="8"/>
            <path d="M86 96a12 12 0 0 1 24 0z"/>
            </g>
            <g className="dc-person dc-person--c">
            <circle cx="70" cy="60" r="10"/>
            <path d="M55 90a15 15 0 0 1 30 0z"/>
            </g>
            <path className="dc-arrow" d="M70 30l8 11H62z"/>
            </g>
            </svg>
            <span className="develop-card__num">03</span>
          </div>
        </Reveal>

        <Reveal
          as="article"
          index={3}
          className={`${CARD} dc--4`}
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-alt text-xl leading-[1.4] font-semibold">Professional Readiness</h3>
            <p className="text-[13px] leading-[22px] opacity-[0.82]">Turning up on time. Writing a clear update. Saying when you’re stuck. The things that decide whether people want to work with you again.</p>
          </div>

          <div className={ART} aria-hidden="true">
            <svg className="dc-art dc-art--4" viewBox="0 0 140 132" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
            <circle className="dc-halo" cx="70" cy="66" r="46"/>
            <g className="dc-in">
            <circle className="dc-clock-face" cx="70" cy="66" r="27"/>
            <circle className="dc-clock-rim" cx="70" cy="66" r="27"/>
            <line className="dc-hand dc-hand--h" x1="70" y1="66" x2="70" y2="51"/>
            <line className="dc-hand dc-hand--m" x1="70" y1="66" x2="85" y2="66"/>
            <circle className="dc-pivot" cx="70" cy="66" r="3.5"/>
            </g>
            </svg>
            <span className="develop-card__num">04</span>
          </div>
        </Reveal>

        <Reveal
          as="article"
          index={4}
          className={`${CARD} dc--5`}
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-alt text-xl leading-[1.4] font-semibold">Entrepreneurship & Financial Literacy</h3>
            <p className="text-[13px] leading-[22px] opacity-[0.82]">Where the money comes from, and why most good ideas run out of it before they work. Useful whether you start something or join something.</p>
          </div>

          <div className={ART} aria-hidden="true">
            <svg className="dc-art dc-art--5" viewBox="0 0 140 132" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
            <circle className="dc-halo" cx="70" cy="66" r="46"/>
            <g className="dc-in">
            <rect className="dc-bar dc-bar--1" x="45" y="74" width="13" height="19" rx="3.5"/>
            <rect className="dc-bar dc-bar--2" x="63" y="62" width="13" height="31" rx="3.5"/>
            <rect className="dc-bar dc-bar--3" x="81" y="50" width="13" height="43" rx="3.5"/>
            <path className="dc-trend" d="M44 64l17-11 14 8 21-21"/>
            <path className="dc-trend-head" d="M86 40h11v11"/>
            </g>
            </svg>
            <span className="develop-card__num">05</span>
          </div>
        </Reveal>

        <Reveal
          as="article"
          index={5}
          className={`${CARD} dc--6`}
        >
          <div className="flex flex-col gap-1.5">
            <h3 className="font-alt text-xl leading-[1.4] font-semibold">Practical Application</h3>
            <p className="text-[13px] leading-[22px] opacity-[0.82]">By week twelve you’ve built something an organisation asked for. That’s the part people ask you about later.</p>
          </div>

          <div className={ART} aria-hidden="true">
            <svg className="dc-art dc-art--6" viewBox="0 0 140 132" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
            <circle className="dc-halo" cx="70" cy="66" r="46"/>
            <g className="dc-in">
            <rect className="dc-block dc-block--1" x="44" y="68" width="25" height="25" rx="6"/>
            <rect className="dc-block dc-block--2" x="73" y="68" width="25" height="25" rx="6"/>
            <rect className="dc-block dc-block--3" x="58.5" y="40" width="25" height="25" rx="6"/>
            </g>
            </svg>
            <span className="develop-card__num">06</span>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
