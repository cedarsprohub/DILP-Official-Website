import Reveal from '@/components/Reveal';
import Button from '@/components/Button';

const STEPS = [
  ['Learn', 'Build foundational knowledge and core skills.'],
  ['Practise', 'Apply learning through guided exercises.'],
  ['Build', 'Develop solutions through real-world projects.'],
  ['Present', 'Share outcomes and get feedback.'],
  ['Progress', 'Grow your profile and unlock opportunities.'],
];

export default function Journey() {
  return (
    <section className="bg-white" id="journey">
      <div className="shell py-20 w760:py-14">
        <Reveal className="flex overflow-hidden rounded-[28px] bg-blue-10 w1120:flex-col">
          <div className="relative min-w-0 flex-[470_1_470px] overflow-hidden w1120:h-[420px] w1120:flex-[0_0_auto] w760:h-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/journey-top.webp"
              alt="A DILP participant listening closely during a speak-to-lead session."
              loading="lazy"
              className="absolute inset-0 size-full max-w-none object-cover object-[52%_38%]"
            />
            <p className="absolute bottom-[30px] left-[30px] w-[250px] max-w-[calc(100%-60px)] rounded-2xl bg-yellow-6 px-5 py-4 font-display text-[17px] leading-[25px] font-extrabold text-yellow-ink-strong">
              &ldquo;Learning only counts when you apply it.&rdquo;
            </p>
          </div>

          <div className="flex min-w-0 flex-[850_1_850px] flex-col items-start gap-6 px-12 py-11 w1120:flex-[0_0_auto] w760:px-6 w760:py-8">
            <h2 className="flex flex-col gap-1 font-display text-[33px] leading-[1.18] font-extrabold tracking-[-0.9px] text-white w760:text-[26px]">
              <span>A structured journey from</span>
              <span className="text-yellow-6">learning to application</span>
            </h2>

            {/* Five steps in two columns; the fifth spans the row. */}
            <div className="grid w-full grid-cols-2 gap-2.5 w760:grid-cols-1">
              {STEPS.map(([name, detail], i) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-[14px] bg-blue-9 py-3.5 pr-[18px] pl-4 transition-[background-color,translate] duration-200 ease-(--ease-brand) last:col-span-2 hover:translate-x-1 hover:bg-[#003173] w760:last:col-auto"
                >
                  <span className="grid size-7 flex-none place-items-center rounded-[50%] bg-yellow-6 font-display text-[13px] font-extrabold text-yellow-ink-strong">
                    {i + 1}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <strong className="font-display text-[15px] font-bold text-white">{name}</strong>
                    <span className="text-xs text-dark-muted-2">{detail}</span>
                  </span>
                </div>
              ))}
            </div>

            <Button href="#apply" variant="yellow-alt" size="md">
              {/* One string, so the glyph shapes with the words rather than
                  as a second anonymous flex item. */}
              {'Start your journey \u00a0\u2192'}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
