import Reveal from '@/components/Reveal';
import Button, { Ico } from '@/components/Button';
import { APPLICATIONS_OPEN } from '@/lib/site';

const FACTS = [
  {
    icon: '/assets/svg/icon-calendar.svg',
    small: 'PROGRAMME LENGTH',
    strong: '12 weeks',
    tone: 'bg-blue-1 text-blue-6',
  },
  {
    icon: '/assets/svg/icon-location-28.svg',
    small: 'LOCATION',
    strong: 'Bonny Island',
    tone: 'bg-peach-1 text-peach-ink',
  },
  {
    icon: '/assets/svg/icon-graduation.svg',
    small: 'FULLY SPONSORED',
    strong: 'No cost to you',
    tone: 'bg-mint-1 text-green-11',
  },
];

export default function Opportunity() {
  return (
    <section className="bg-text-1" id="apply">
      <div className="shell flex py-14">
        <Reveal className="flex w-full items-center gap-10 rounded-3xl bg-white px-9 py-8 shadow-[var(--shadow-sm)] w1120:flex-wrap w760:gap-6 w760:p-6">
          <div className="flex w-[280px] flex-none flex-col items-start gap-2 w1120:w-full">
            {APPLICATIONS_OPEN ? (
              <span className="flex items-center gap-[7px] rounded-[var(--radius-pill)] bg-green-1 py-1.5 pr-3 pl-[11px] text-xs font-semibold tracking-[1px] text-green-11">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/svg/status-dot.svg"
                  alt=""
                  aria-hidden="true"
                  className="size-[7px] animate-[pulse-dot_1.8s_ease-in-out_infinite]"
                />
                APPLICATIONS OPEN
              </span>
            ) : (
              <span className="rounded-[var(--radius-pill)] bg-text-1 px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap text-text-7">
                APPLICATIONS CLOSED
              </span>
            )}
            <h2 className="font-display text-[32px] font-extrabold tracking-[-1px] text-ink w760:text-[27px]">
              DILP Cohort 2
            </h2>
            <p className="text-xs font-medium text-text-8">
              {APPLICATIONS_OPEN
                ? 'Applications for this cohort are open'
                : 'Applications for this cohort are closed'}
            </p>
          </div>

          <div className="flex min-w-0 flex-1 gap-3.5 w1120:flex-[1_1_320px] w980:flex-wrap">
            {FACTS.map((fact) => (
              <div
                key={fact.small}
                className={`flex min-w-0 flex-1 gap-2 rounded-2xl px-5 py-4 transition-transform duration-200 ease-(--ease-brand) hover:-translate-y-[3px] w980:flex-[1_1_200px] w760:flex-[1_1_100%] ${fact.tone}`}
              >
                <Ico src={fact.icon} size={28} />
                <div className="flex min-w-0 flex-col gap-1">
                  <small className="text-[11px] leading-[17px] opacity-80">{fact.small}</small>
                  <strong className="font-alt text-base font-semibold">{fact.strong}</strong>
                </div>
              </div>
            ))}
          </div>

          <Button href="/get-involved" variant="blue" size="cta" className="w760:w-full">
            Get involved
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
