import Marquee from '@/components/Marquee';
import { tracks } from '@/lib/tracks';

/* The marquee lists every track, then the capstone every cohort ends on. */
const ITEMS = [...tracks.map((t) => t.name), 'Capstone Project'];

export default function TrackMarquee() {
  return (
    <div className="flex h-[68px] items-center overflow-hidden bg-yellow-6" aria-label="Available tracks">
      <Marquee duration={34} reverse>
        {ITEMS.map((name) => (
          <p
            key={name}
            className="flex items-center gap-[22px] px-[11px] font-display text-[17px] font-bold tracking-[-0.2px] whitespace-nowrap text-black"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="size-[5px] flex-none" src="/assets/svg/marquee-sep.svg" alt="" aria-hidden="true" />
            {name}
          </p>
        ))}
      </Marquee>
    </div>
  );
}
