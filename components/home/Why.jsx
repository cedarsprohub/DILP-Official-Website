import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';
import Accordion from '@/components/Accordion';
import Button from '@/components/Button';

const REASONS = [
  {
    question: 'You learn from people who do the work',
    answer:
      'DILP is not a classroom you sit in. You pick a skill, apply it to a real community problem, and leave with work you can show, guided by mentors who do this for a living.',
  },
  {
    question: 'Every week has a plan',
    answer:
      'The programme runs on a set structure: learn, practise, build, present, progress. Each week has stated outcomes, supervised practice and a checkpoint, so you always know where you are and what comes next.',
  },
  {
    question: 'You finish with proof of work',
    answer:
      'Every participant ships a capstone project for a real community organisation. Cohort 1 produced 27 of them. That project, not a certificate alone, is what you show the next person who asks what you can do.',
  },
  {
    question: 'A route to what comes next',
    answer:
      'Graduation is a handover, not an ending. Partners open doors to internships, jobs and live briefs, and mentors stay reachable while you take the next step.',
  },
];

export default function Why() {
  return (
    <section className="bg-white" id="why">
      <div className="shell flex flex-col gap-9 py-20 w760:py-14">
        <Reveal as="h2" className={heading2Class()}>
          <span>Why</span> <Accent>choose DILP?</Accent>
        </Reveal>

        <div className="flex items-stretch gap-10 w1120:flex-col">
          <div className="flex min-w-0 flex-[560_1_560px] flex-col items-start gap-6 w1120:flex-[0_0_auto]">
            <Reveal className="w-full">
              <Accordion items={REASONS} single openFirst />
            </Reveal>
            <Reveal index={1}>
              <Button href="/get-involved" variant="blue" size="md">
                Get involved
              </Button>
            </Reveal>
          </div>

          <Reveal className="min-w-0 flex-[720_1_720px] overflow-hidden rounded-3xl bg-blue-2 w1120:flex-[0_0_auto]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/why-class.webp"
              alt="A DILP facilitator leading a mindset-shift session in front of a whiteboard."
              loading="lazy"
              className="size-full min-h-[388px] object-cover object-[center_28%] w1120:h-[380px] w1120:min-h-0"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
