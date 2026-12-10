import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';
import Button, { ArrowIcon } from '@/components/Button';
import { MetaPill } from '@/components/Tag';
import { homeCards } from '@/lib/home-cards';
import { WEEKS } from '@/lib/tracks';

const META = [
  { icon: '/assets/svg/icon-clock.svg', label: `${WEEKS} weeks` },
  { icon: '/assets/svg/icon-location.svg', label: 'Onsite (Bonny Island)' },
];

export default function Tracks() {
  return (
    <section className="bg-white" id="tracks">
      <div className="shell flex flex-col items-center gap-10 py-20 w760:py-14">
        <Reveal as="h2" className={heading2Class()}>
          <Accent>Choose</Accent> <span>your track</span>
        </Reveal>

        <div className="grid w-full grid-cols-4 gap-x-5 gap-y-7 w1120:grid-cols-3 w980:grid-cols-2 w760:grid-cols-1">
          {homeCards.map((card, i) => (
            <Reveal
              key={card.slug}
              as="article"
              index={i}
              className="group/card relative flex flex-col overflow-hidden rounded-[20px] border border-text-2 bg-white transition-[transform,box-shadow,border-color] duration-[250ms] ease-(--ease-brand) hover:-translate-y-1 hover:border-blue-2 hover:shadow-[var(--shadow-md)]"
            >
              <div className="relative h-[168px] overflow-hidden bg-text-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/assets/img/${card.image}`}
                  alt={card.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[600ms] ease-(--ease-brand) group-hover/card:scale-[1.06]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-4 px-6 py-5">
                {/* Title and blurb sit closer together than the meta row below. */}
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-alt text-xl leading-[1.25] font-semibold text-ink w760:text-[21px]">
                    {/* The heading link stretches over the whole card, so
                        clicking anywhere opens the track. */}
                    <Link
                      href={`/tracks/${card.slug}`}
                      className="text-inherit transition-colors after:absolute after:inset-0 after:z-1 after:content-[''] group-hover/card:text-blue-6"
                    >
                      {card.name}
                    </Link>
                  </h3>

                  <p className="text-[13px] leading-[22px] text-text-8">{card.blurb}</p>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                  <MetaPill items={META} tight />
                  {/* Sits above the stretched link so it stays clickable. */}
                  <Button
                    href={`/tracks/${card.slug}`}
                    variant="blue"
                    size="xs"
                    className="relative z-2"
                  >
                    See the track <ArrowIcon />
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
