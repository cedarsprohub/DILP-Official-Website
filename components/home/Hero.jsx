import Button from '@/components/Button';
import { TRACK_COUNT, TRACK_COUNT_WORD } from '@/lib/site';

const AVATARS = [1, 2, 3, 4];

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="shell flex items-center gap-[60px] py-16 w980:flex-col w980:items-stretch w980:gap-10 w760:py-10">
        <div className="flex min-w-0 flex-[720_1_720px] flex-col items-start gap-7 w980:flex-[0_0_auto]">
          <h1 className="flex flex-col gap-1 font-display text-[58px] leading-[66px] font-extrabold tracking-[-1.6px] text-ink w1700up:text-[64px] w1700up:leading-[74px] w1360:text-[50px] w1360:leading-[58px] w760:text-[38px] w760:leading-[46px] w760:tracking-[-1px]">
            <span>Developing digital skills</span>
            <span className="flex flex-wrap items-center gap-3.5">
              <span>Building responsible</span>
              <span className="inline-block rounded-[14px] bg-yellow-6 px-[18px] pt-1 pb-2 transition-transform duration-[350ms] ease-(--ease-brand) hover:scale-[1.02] hover:-rotate-[1.5deg] w760:rounded-[10px] w760:px-3 w760:pt-0.5 w760:pb-[5px]">
                leaders
              </span>
            </span>
          </h1>

          <p className="w-[560px] max-w-full text-xl font-medium text-text-8 w760:text-[17px]">
            Twelve weeks of practical training, mentorship and a capstone project, so you finish with a
            skill you can use and work you can show.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button href="#tracks" variant="blue" size="lg">
              Explore the {TRACK_COUNT_WORD} tracks
            </Button>
            <Button href="#tracks" variant="outline" size="lg">
              Compare the {TRACK_COUNT} tracks
            </Button>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="group/stack flex items-center">
              {AVATARS.map((n) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={n}
                  src={`/assets/img/hero-avatar-${n}.webp`}
                  width={38}
                  height={38}
                  alt=""
                  loading="lazy"
                  className="-ml-3 size-[38px] rounded-full border-2 border-white object-cover transition-transform duration-[220ms] ease-(--ease-brand) first:ml-0 group-hover/stack:-translate-y-[3px]"
                />
              ))}
            </div>
            <p className="flex flex-col gap-px text-sm">
              <strong className="font-semibold text-black">200+ individuals enrolled</strong>
              <span className="font-medium text-text-8">across Cohort 1 and Cohort 2</span>
            </p>
          </div>
        </div>

        <div className="aspect-[480/560] max-h-[720px] min-w-0 flex-[480_1_480px] overflow-hidden rounded-[28px] bg-text-1 w980:aspect-auto w980:h-[420px] w980:flex-[0_0_auto] w760:h-[320px] w760:rounded-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/hero-media.webp"
            width={480}
            height={560}
            alt="Two DILP participants presenting their work with a laptop at the Cedars Productivity Centre."
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
