import Marquee from './Marquee';
import { TICKER_ITEMS } from '@/lib/site';

export default function Ticker() {
  return (
    <div className="flex h-[42px] items-center overflow-hidden bg-ink" aria-label="Programme announcements">
      <Marquee duration={42}>
        {TICKER_ITEMS.map((item) => (
          <p
            key={item}
            className="flex items-center gap-[18px] whitespace-nowrap px-[9px] text-[11px] font-semibold tracking-[0.9px] text-white"
          >
            {item}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="size-[5px] flex-none" src="/assets/svg/ticker-dot.svg" alt="" aria-hidden="true" />
          </p>
        ))}
      </Marquee>
    </div>
  );
}
