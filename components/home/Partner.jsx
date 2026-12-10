import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';
import Button from '@/components/Button';

/* The partner heading runs a notch smaller than the site's section heading,
   and does not grow on the widest screens. */
const SCALE = 'text-[36px] w980:text-[30px] w760:text-[26px]';

const PILLARS = [
  {
    art: '/assets/svg/pillar-1.svg',
    title: 'Sponsorship',
    copy: 'Fund a place so a participant pays nothing.',
  },
  {
    art: '/assets/svg/pillar-2.svg',
    title: 'Mentorship',
    copy: 'Give a few hours a month to guide a team.',
  },
  {
    art: '/assets/svg/pillar-3.svg',
    title: 'Equipment & Connectivity',
    copy: 'Supply laptops, tools or connectivity for the cohort.',
  },
  {
    art: '/assets/svg/pillar-4.svg',
    title: 'Opportunity Pathways',
    copy: 'Open a door to an internship, a job or a live brief.',
  },
];

export default function Partner() {
  return (
    <section className="bg-text-1" id="partner">
      <div className="shell flex flex-col gap-11 py-20 w760:py-14">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Reveal className="flex flex-col gap-3.5">
            <h2 className={heading2Class('stack', '', SCALE)}>
              <span>Four ways to</span>
              <Accent>back a cohort</Accent>
            </h2>
            <p className="max-w-[560px] text-base font-medium text-text-7">
              Partners widen access, deepen the work and connect participants to real
              opportunities. Here is where support goes.
            </p>
          </Reveal>

          <Reveal index={1}>
            <Button href="/get-involved" variant="black" size="lg">
              {'Talk to us about partnering \u00a0\u2192'}
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-4 gap-5 w1120:grid-cols-2 w760:grid-cols-1">
          {PILLARS.map((pillar, i) => (
            <Reveal
              as="article"
              key={pillar.title}
              index={i}
              className="group flex flex-col gap-4 rounded-[20px] border border-blue-1 bg-white px-[26px] py-7 transition-[transform,box-shadow] duration-[250ms] ease-(--ease-brand) hover:-translate-y-[5px] hover:shadow-[var(--shadow-md)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pillar.art}
                alt=""
                aria-hidden="true"
                className="size-[52px] transition-[scale,rotate] duration-300 ease-(--ease-brand) group-hover:scale-[1.08] group-hover:-rotate-6"
              />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-lg leading-[25px] font-bold tracking-[-0.3px] text-black">
                  {pillar.title}
                </h3>
                <p className="text-sm font-medium text-text-7">{pillar.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
