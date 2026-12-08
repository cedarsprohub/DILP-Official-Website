import Button from '@/components/Button';
import { APPLICATIONS_OPEN } from '@/lib/site';

/* =========================================================================
   The Figma promo cluster is now a single full-width card. The quiz and
   "Delivered by" cards were dropped from the design; they are not rebuilt
   here, and the markup for them is in the old static index.html if they are
   ever wanted back.
   ========================================================================= */

export default function Promo() {
  return (
    <section className="bg-white">
      <div className="shell flex items-stretch gap-5 pb-20 w1120:flex-col w760:pb-12">
        <div className="flex min-w-0 flex-[1_1_100%] overflow-hidden rounded-3xl bg-blue-6 w1120:flex-[0_0_auto] w760:flex-col">
          <div className="flex min-w-0 flex-[960_1_960px] flex-col justify-between gap-8 py-10 pr-8 pl-10 w760:flex-[0_0_auto] w760:gap-6 w760:p-7">
            <div className="flex flex-col items-start gap-5">
              {/* Closed applications lose the chip's go-signal yellow. */}
              <span
                className={`rounded-[var(--radius-pill)] px-3 py-[7px] font-alt text-base leading-[1.4] font-medium ${
                  APPLICATIONS_OPEN ? 'bg-yellow-6 text-black' : 'bg-blue-5 text-white'
                }`}
              >
                {APPLICATIONS_OPEN ? 'APPLICATIONS OPEN' : 'APPLICATIONS CLOSED'}
              </span>
              {/* 670/888 of the copy column, per Figma */}
              <h2 className="max-w-[75.5%] font-alt text-5xl leading-[1.4] font-semibold tracking-[-0.96px] text-white w1360:text-[42px] w760:max-w-full w760:text-[30px]">
                Pick the track that matches the work you want to do.
              </h2>
            </div>
            <Button href="#tracks" variant="yellow" size="lg" className="self-start">
              See the tracks
            </Button>
          </div>

          <div className="relative min-w-0 flex-[360_1_360px] overflow-hidden w760:h-60 w760:flex-[0_0_auto]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/promo-goodgods.webp"
              alt="DILP participants listening during a session."
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[34%_30%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
