import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';
import Accordion from '@/components/Accordion';

const QUESTIONS = [
  {
    question: 'Can I apply with no tech experience?',
    answer:
      'Yes. DILP is open to young people who can commit to 12 weeks of practical learning in Bonny Island. No prior tech experience is required. Applications are assessed on motivation, availability and readiness to work on a real community project.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Nothing. The programme is fully sponsored, so there is no cost to selected participants. Training, mentorship and the capstone project are all covered.',
  },
  {
    question: 'Which track should I choose?',
    answer:
      'Pick the track that matches the work you want to do: Cybersecurity & Digital Safety, Front-End Development, Back-End Development, Product Design, Graphic Design, AI & Automation, Data Analytics or Social Media Marketing. Every track runs the same twelve weeks and ends in a capstone, so the question is which kind of work you want to be doing, not which is shortest.',
  },
  {
    question: 'How much time will it take each week?',
    answer:
      'Sessions run onsite in Bonny Island across the 12 weeks, with supervised practice between them. Expect a consistent weekly commitment. The exact timetable is confirmed with each cohort before it starts.',
  },
  {
    question: 'What do I get at the end?',
    answer:
      'A skill you can use, a capstone project built for a real community organisation, and a route to what comes next through our partners and mentors.',
  },
  {
    question: 'How are participants selected?',
    answer:
      'Applications are reviewed on motivation, availability and readiness to work on a real project. Cohort 1 received 97 applications and admitted 44, so places are limited. Apply early.',
  },
];

export default function Faq() {
  return (
    <section className="bg-white" id="faq">
      <div className="shell flex flex-col items-center gap-10 pt-[88px] pb-24 w760:pt-14 w760:pb-16">
        <Reveal as="h2" className={heading2Class()}>
          <span>Questions,</span> <Accent>answered</Accent>
        </Reveal>

        <div className="flex w-full items-start gap-10 w1120:flex-col">
          <Accordion items={QUESTIONS} variant="cards" className="min-w-0 flex-1 w1120:flex-[0_0_auto]" />

          <Reveal className="aspect-[640/599] min-w-0 flex-1 overflow-hidden rounded-2xl bg-blue-2 w1120:aspect-auto w1120:h-[420px] w1120:w-full w1120:flex-[0_0_auto]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/faq-media.webp"
              alt="A DILP participant speaking during a class discussion."
              loading="lazy"
              className="size-full object-cover object-[58%_center]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
