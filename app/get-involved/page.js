import Reveal from '@/components/Reveal';
import Button from '@/components/Button';
import Marquee from '@/components/Marquee';
import Accordion from '@/components/Accordion';
import GiveCard from '@/components/involved/GiveCard';
import DonationForm from '@/components/involved/DonationForm';
import { PARTNERSHIPS_EMAIL, PAYSTACK, pad, SITE_NAME } from '@/lib/site';

const DESCRIPTION =
  'Partner with DILP or make a donation to support practical digital training, mentorship and opportunities for young people in Bonny Island.';

export const metadata = {
  title: `Get involved | ${SITE_NAME}`,
  description: DESCRIPTION,
  openGraph: {
    title: `Get involved | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ['/assets/img/involved-hero.webp'],
  },
};

const PARTNER_MAIL = `mailto:${PARTNERSHIPS_EMAIL}?subject=${encodeURIComponent(
  'Partnership enquiry: DILP'
)}`;

/* Words on the yellow ribbon, which scrolls leftward. */
const CONTRIBUTE_WAYS = [
  'Sponsorship',
  'Coaching',
  'Equipment & Connectivity',
  'Opportunity Pathways',
  'Donations',
  'Volunteering',
  'Live Briefs',
];

const PARTNER_OPTIONS = [
  [
    'involved-gift.svg',
    'bg-blue-pale',
    'Sponsorship',
    'Fund a place so a participant pays nothing.',
    'Support access to practical training and programme delivery.',
  ],
  [
    'involved-mentor.svg',
    'bg-mint-1',
    'Mentorship',
    'Give a few hours a month to guide a team.',
    'Share your experience, review work and help participants grow.',
  ],
  [
    'involved-tools.svg',
    'bg-peach-1',
    'Equipment & Connectivity',
    'Supply laptops, tools or connectivity for the cohort.',
    'Help put the right resources in the hands of learners.',
  ],
  [
    'involved-pathways.svg',
    'bg-yellow-1',
    'Opportunity Pathways',
    'Open a door to an internship, a job or a live brief.',
    'Connect practical learning with real-world experience.',
  ],
];

const PARTNER_STEPS = [
  ['Share your interest', 'Tell us about your organisation, expertise or resources.'],
  ['Explore the fit', 'Discuss where your support can meet programme needs.'],
  ['Agree the next steps', 'Shape a practical contribution with the DILP team.'],
];

/* Direct giving through Paystack. The amounts are suggestions in copy only;
   Paystack's own page takes the final figure, so they are not form values. */
const GIVE_CURRENCIES = [
  {
    key: 'ngn',
    label: 'Give in Naira',
    symbol: '₦',
    code: 'NGN',
    blurb: 'For supporters giving from within Nigeria.',
    amounts: ['25,000', '50,000', '150,000'],
    note: 'Card, bank transfer or USSD.',
  },
  {
    key: 'usd',
    label: 'Give in Dollars',
    symbol: '$',
    code: 'USD',
    blurb: 'For supporters giving from outside Nigeria.',
    amounts: ['25', '50', '100'],
    note: 'International cards accepted.',
  },
];

const SUPPORT_QA = [
  {
    question: 'Can I contribute more than money?',
    answer:
      'Yes. Mentorship, equipment, connectivity and opportunity pathways are all ways to support DILP. Share your expertise, provide tools or open a door to an internship, a job or a live brief.',
  },
  {
    question: 'Can an organisation partner with DILP?',
    answer:
      'Yes. Start a partnership enquiry to discuss sponsorship, mentorship, equipment or opportunities that fit your organisation and the programme’s needs.',
  },
  {
    question: 'What will my donation support?',
    answer:
      'Support can go towards sponsored places, programme delivery, laptops, tools and connectivity. Discuss your intended contribution with the DILP team.',
  },
  {
    question: 'Can I make a payment on this page?',
    answer:
      'Yes. The Give now section takes card payments through Paystack in either Naira or Dollars, and emails you a receipt. The enquiry form below it is for pledges, recurring gifts and corporate donations, where the arrangement is agreed with the DILP team first.',
  },
];

const LABEL = 'text-xs font-extrabold tracking-[0.4px] text-blue-6';
const LABEL_AMBER = 'text-xs font-extrabold tracking-[0.4px] text-yellow-6';
const BAND_H2 =
  'font-display text-[38px] leading-[1.22] font-extrabold text-ink w980:text-[30px]';
const BAND_P = 'text-lg leading-[1.48] text-text-7';

export default function GetInvolved() {
  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section className="bg-white">
        <div className="shell flex items-center gap-16 pt-[60px] pb-16 w1120:flex-col w1120:items-stretch w1120:gap-10 w760:pt-9 w760:pb-10">
          <div className="flex min-w-0 flex-[650_1_650px] flex-col gap-6 w1120:flex-[0_0_auto]">
            <h1 className="font-display text-[58px] leading-[1.15] font-extrabold text-ink w980:text-[44px] w760:text-[32px]">
              Help build skills.
              <br />
              Open doors.
              <br />
              <span className="text-blue-6">Shape what&rsquo;s next.</span>
            </h1>
            <p className="max-w-[580px] text-xl leading-[1.4] font-medium text-text-8 w760:text-[17px]">
              {DESCRIPTION}
            </p>
            <p className="flex items-center gap-2.5 text-sm font-medium text-text-7">
              <span aria-hidden="true" className="size-[7px] flex-none rounded-[50%] bg-yellow-6" />
              Developing digital skills. Building responsible leaders.
            </p>
          </div>

          <div className="flex min-w-0 flex-[606_1_606px] flex-col gap-4 w1120:flex-[0_0_auto]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/involved-hero.webp"
              alt="The DILP cohort together at the Cedars Productivity Centre."
              loading="lazy"
              className="h-[420px] w-full rounded-3xl object-cover w760:h-60"
            />
            <div className="flex gap-4 w760:flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/img/involved-participants.webp"
                alt="DILP participants during a session."
                loading="lazy"
                className="h-[170px] w-[238px] flex-none rounded-3xl object-cover w760:h-[180px] w760:w-full"
              />
              <div className="flex h-[170px] min-w-0 flex-1 flex-col justify-center gap-2.5 rounded-3xl bg-yellow-6 p-6 text-ink w760:h-auto">
                <p className="font-display text-[22px] leading-[1.25] font-extrabold">
                  A place to learn.
                  <br />A chance to grow.
                </p>
                <span className="text-sm font-medium">Help strengthen the pathway.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- ribbon */}
      <div
        className="flex h-[68px] items-center overflow-hidden bg-yellow-6"
        aria-label="Ways to contribute"
      >
        <Marquee duration={38}>
          {CONTRIBUTE_WAYS.map((way) => (
            <p
              key={way}
              className="px-[26px] font-display text-[17px] font-bold tracking-[-0.2px] whitespace-nowrap text-ink w760:px-[18px] w760:text-base"
            >
              {way}
            </p>
          ))}
        </Marquee>
      </div>

      {/* --------------------------------------------------- partnerships */}
      <section className="bg-white" id="partnerships">
        <div className="shell flex flex-col gap-10 py-20 w760:py-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal className="flex min-w-0 flex-[1_1_560px] flex-col gap-4">
              <span className={LABEL}>PARTNER WITH DILP</span>
              <h2 className={BAND_H2}>
                Your expertise. Your resources.
                <br />
                Makes a stronger pathway.
              </h2>
              <p className={BAND_P}>
                Partners widen access, deepen the work and connect participants to real
                opportunities. Here is where support goes.
              </p>
            </Reveal>
            <Reveal as="span" className="inline-flex">
              <Button href={PARTNER_MAIL} variant="blue" size="enquiry">
                Start a partnership enquiry &nbsp;&rarr;
              </Button>
            </Reveal>
          </div>

          <div className="grid grid-cols-4 gap-5 w1120:grid-cols-2 w760:grid-cols-1">
            {PARTNER_OPTIONS.map(([icon, fill, title, summary, detail], i) => (
              <Reveal
                as="article"
                key={title}
                index={i}
                className={`flex flex-col gap-5 rounded-3xl p-7 transition-[transform,box-shadow] duration-[250ms] ease-(--ease-brand) hover:-translate-y-1 hover:shadow-[var(--shadow-md)] ${fill}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/svg/${icon}`} alt="" aria-hidden="true" className="size-9" />
                <h3 className="font-display text-[22px] leading-[1.25] font-extrabold text-ink">
                  {title}
                </h3>
                <p className="text-base leading-[1.4] font-semibold text-ink">{summary}</p>
                <p className="mt-auto text-sm leading-[1.4] font-medium text-text-8">{detail}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="grid grid-cols-[275px_repeat(3,minmax(0,1fr))] gap-10 rounded-3xl bg-surface-soft p-8 w1120:grid-cols-2 w1120:gap-7 w760:grid-cols-1 w760:p-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-[22px] font-extrabold text-ink">
                Let&rsquo;s find the right fit.
              </h3>
              <p className="text-sm leading-[1.4] font-medium text-text-7">
                Start with a conversation about how you&rsquo;d like to contribute.
              </p>
            </div>
            {PARTNER_STEPS.map(([title, body], i) => (
              <div key={title} className="flex flex-col gap-2.5">
                <span className="font-display text-sm font-extrabold text-blue-6">{pad(i + 1)}</span>
                <h4 className="text-base leading-[1.4] font-bold text-ink">{title}</h4>
                <p className="text-sm leading-[1.4] font-medium text-text-7">{body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- give now */}
      <section className="bg-surface-tint" id="give">
        <div className="shell flex flex-col gap-9 py-20 w760:gap-7 w760:py-14">
          <Reveal className="flex max-w-[620px] flex-col gap-3.5">
            <span className={LABEL_AMBER}>GIVE NOW</span>
            {/* Its own ramp rather than BAND_H2: "Give now" is the one band
                heading the stylesheet leaves at 38px through 980px. */}
            <h2 className="font-display text-[38px] leading-[1.22] font-extrabold text-ink w760:text-[28px]">
              Make a donation
              <br />
              in Naira or Dollars.
            </h2>
            <p className={BAND_P}>
              Give directly through Paystack. Choose the currency that suits you, enter any amount,
              and a receipt is emailed to you.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-6 w1120:grid-cols-1">
            {GIVE_CURRENCIES.map((card, i) => (
              <GiveCard key={card.key} card={card} url={PAYSTACK[card.key]} index={i} />
            ))}
          </div>

          <p className="max-w-[760px] text-sm leading-[1.5] text-text-7">
            Payments are handled by Paystack. DILP never sees or stores your card details. For a
            pledge, a recurring gift or a corporate donation,{' '}
            <a href="#donate" className="font-bold text-blue-6 underline">
              send a donation enquiry
            </a>{' '}
            instead.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------ donations */}
      <section className="bg-white" id="donate">
        <div className="shell py-20 w760:py-14">
          <DonationForm>
            <div className="flex flex-col gap-6 bg-blue-10 p-11 w760:p-7">
              <span className={LABEL_AMBER}>MAKE A DONATION</span>
              <h2 className="font-display text-[42px] leading-[1.2] font-extrabold text-white w980:text-[34px] w760:text-[28px]">
                Help keep the door
                <br />
                to learning open.
              </h2>
              <p className="text-lg leading-[1.48] text-blue-1">
                Support a place on the programme, contribute to delivery, or help provide the tools
                participants need to learn and build.
              </p>
              <ul className="flex flex-col gap-3.5">
                {[
                  'Practical digital training',
                  'Mentorship and capstone projects',
                  'Laptops, tools and connectivity',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3 text-base font-semibold text-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/svg/icon-check.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-[18px] flex-none"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/img/involved-at-work.webp"
                alt="DILP participants at work during a session."
                loading="lazy"
                className="h-[290px] w-full rounded-[20px] object-cover"
              />
              <p className="mt-auto text-sm leading-[1.4] font-medium text-blue-2">
                No cost to selected participants. Your support helps strengthen that pathway.
              </p>
            </div>
          </DonationForm>
        </div>
      </section>

      {/* ---------------------------------------------- support questions */}
      <section className="bg-white">
        <div className="shell flex gap-20 py-20 w1120:flex-col w1120:gap-10 w760:py-14">
          <Reveal className="flex flex-[0_0_420px] flex-col gap-[18px] w1120:flex-[0_0_auto]">
            <span className={LABEL}>GOOD TO KNOW</span>
            <h2 className={BAND_H2}>
              A few questions,
              <br />
              answered.
            </h2>
            <p className={BAND_P}>
              Whether you&rsquo;re giving as an individual or bringing an organisation on board,
              there&rsquo;s more than one way to get involved.
            </p>
          </Reveal>

          <Accordion items={SUPPORT_QA} variant="support" className="min-w-0 flex-1" />
        </div>
      </section>

      {/* ------------------------------------------------------ invitation */}
      <section className="bg-blue-6">
        <div className="shell flex flex-col items-center gap-6 py-[76px] text-center w760:py-13">
          <span className={LABEL_AMBER}>BUILD THE PATHWAY WITH US</span>
          <h2 className="max-w-[920px] font-display text-5xl leading-[1.2] font-extrabold text-white w980:text-4xl w760:text-[28px]">
            <span className="text-yellow-6">Skills need opportunity.</span>
            <br />
            You can help connect the two.
          </h2>
          <p className="max-w-[650px] text-lg leading-[1.4] font-medium text-blue-1">
            Bring your resources, your experience or your network. Help young people turn learning
            into practical work.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Button href={PARTNER_MAIL} variant="yellow" size="track">
              Start a partnership enquiry
            </Button>
            <Button href="#give" variant="ghost-blue" size="track">
              Make a donation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
