import Reveal from '@/components/Reveal';
import Button from '@/components/Button';
import { APPLICATIONS_OPEN, PARTNERSHIPS_EMAIL } from '@/lib/site';

const AVATARS = [1, 2, 3, 4];

/* The band closes every page. The home page says "you", the pages aimed
   at partners and readers say "someone". */
export default function FinalCta({ id, subject = 'you' }) {
  return (
    <section className="bg-blue-6" id={id}>
      <div className="shell flex flex-col items-center gap-[26px] pt-20 pb-[88px] text-center w760:pt-14 w760:pb-16">
        <Reveal
          as="span"
          className="rounded-[var(--radius-pill)] bg-blue-cta px-5 py-[11px] text-[11px] font-semibold tracking-[1.2px] text-yellow-6"
        >
          COHORT 2 &middot; {APPLICATIONS_OPEN ? 'APPLICATIONS OPEN' : 'APPLICATIONS CLOSED'}
        </Reveal>

        <Reveal
          as="h2"
          className="flex flex-col font-display text-[52px] leading-[62px] font-extrabold tracking-[-1.6px] text-white w1700up:text-[58px] w1700up:leading-[70px] w980:text-[38px] w980:leading-[46px] w980:tracking-[-1px] w760:text-[30px] w760:leading-[38px]"
        >
          <span className="text-yellow-6">Twelve weeks from now,</span>
          <span>{subject} could have shipped something.</span>
        </Reveal>

        <Reveal as="p" className="w-[600px] max-w-full text-base leading-[27px] font-medium text-blue-pale">
          {APPLICATIONS_OPEN
            ? 'Applications for Cohort 2 are open. Pick your track and apply, or help the next cohort happen: partner with the programme or support a place.'
            : 'Applications for Cohort 2 are closed. You can still help the next cohort happen: partner with the programme or support a place.'}
        </Reveal>

        <Reveal className="flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/get-involved" variant="yellow" size="pill-12">
            Get involved
          </Button>
          <Button
            href={`mailto:${PARTNERSHIPS_EMAIL}?subject=${encodeURIComponent('Partnering with DILP')}`}
            variant="ghost-blue"
            size="cta"
          >
            Partner with DILP
          </Button>
          <Button
            href={`mailto:${PARTNERSHIPS_EMAIL}?subject=${encodeURIComponent('Supporting DILP')}`}
            variant="ghost-blue"
            size="cta"
          >
            Support the programme
          </Button>
        </Reveal>

        {/* The faces overlap by 12px, each ringed in the section's own blue. */}
        <Reveal className="flex items-center pt-2">
          {AVATARS.map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={n}
              src={`/assets/img/cohort-avatar-${n}.webp`}
              width="52"
              height="52"
              alt=""
              loading="lazy"
              className="-ml-3 size-[52px] rounded-[50%] border-[3px] border-blue-6 object-cover first:ml-0"
            />
          ))}
          <span className="-ml-3 grid size-[52px] place-items-center rounded-[50%] border-[3px] border-blue-6 bg-yellow-6 object-cover font-display text-[13px] font-bold text-yellow-ink-strong">
            200+
          </span>
        </Reveal>
      </div>
    </section>
  );
}
