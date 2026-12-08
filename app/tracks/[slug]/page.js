import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import Button from '@/components/Button';
import FinalCta from '@/components/FinalCta';
import { MetaPill } from '@/components/Tag';
import Curriculum from '@/components/track/Curriculum';
import { trackHeadingClass, TrackAccent } from '@/components/track/TrackHeading';
import { tracks, WEEKS } from '@/lib/tracks';
import { pad, numberWord, SITE_NAME } from '@/lib/site';

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const track = tracks.find((t) => t.slug === slug);
  if (!track) return {};

  const title = `${track.name} | DILP | ${SITE_NAME}`;
  return {
    title,
    description: track.description,
    openGraph: {
      title,
      description: track.description,
      images: [`/assets/img/${track.image}`],
    },
  };
}

/* Every band on this page shares one rhythm. */
const SECTION = 'flex w-full flex-col items-start gap-10 py-[88px] w760:gap-7 w760:py-14';
const CRUMB = 'transition-colors duration-[180ms] ease-(--ease-brand) hover:text-blue-6';
const BULLET = 'flex gap-3 text-[15px] leading-[1.55] text-text-8';

export default async function TrackPage({ params }) {
  const { slug } = await params;
  const track = tracks.find((t) => t.slug === slug);
  if (!track) notFound();

  const others = tracks.filter((t) => t.slug !== track.slug);

  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section className="bg-surface-tint">
        <div className="shell flex items-center gap-[60px] py-14 w980:flex-col w980:items-stretch w980:gap-9 w760:py-9">
          <div className="flex min-w-0 flex-[700_1_700px] flex-col items-start gap-5 w980:flex-[0_0_auto]">
            <nav
              className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-text-8"
              aria-label="Breadcrumb"
            >
              <a href="/#tracks" className={CRUMB}>
                Programmes
              </a>
              <span aria-hidden="true">&rsaquo;</span>
              <a href="/#tracks" className={CRUMB}>
                Tracks
              </a>
              <span aria-hidden="true">&rsaquo;</span>
              <span aria-current="page" className="text-dark">
                {track.shortName}
              </span>
            </nav>

            <span className="rounded-[var(--radius-pill)] bg-blue-1 px-3.5 py-[7px] text-[11px] font-bold tracking-[1px] text-blue-6">
              {track.chip}
            </span>

            <h1 className="max-w-[660px] font-display text-[52px] leading-[1.08] font-extrabold text-dark w980:text-[42px] w760:text-[32px] w760:leading-[1.15]">
              {track.name}
            </h1>
            <p className="max-w-[620px] text-[17px] leading-[1.55] text-text-8 w760:text-base">
              {track.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <MetaPill
                tight
                iconSize={16}
                className="rounded-[32px]"
                items={[
                  { icon: '/assets/svg/icon-clock.svg', label: `${WEEKS} weeks` },
                  { icon: '/assets/svg/icon-location.svg', label: 'Onsite (Bonny Island)' },
                ]}
              />
              <span className="rounded-[var(--radius-pill)] bg-yellow-2 px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap text-yellow-9">
                {'✓  Fully sponsored'}
              </span>
              <span className="rounded-[var(--radius-pill)] bg-text-1 px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap text-text-7">
                Applications closed
              </span>
            </div>

            <div className="flex flex-wrap gap-4 w760:gap-3">
              <Button href="#curriculum" variant="blue" size="track">
                See the curriculum
              </Button>
              <Button href="/get-involved" variant="paper" size="track">
                Get involved
              </Button>
            </div>
          </div>

          <div className="aspect-[480/460] max-h-[560px] min-w-0 flex-[480_1_480px] overflow-hidden rounded-[28px] bg-text-1 w980:aspect-auto w980:h-[380px] w980:flex-[0_0_auto] w760:h-[260px] w760:rounded-[20px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/assets/img/${track.image}`}
              alt={track.imageAlt}
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* --------------------------------------------- what you will learn */}
      <section className="bg-white">
        <div className={`shell ${SECTION}`}>
          {track.overview && track.overview.length ? (
            <Reveal className="flex w-full max-w-[920px] flex-col gap-[18px]">
              <h2 className={trackHeadingClass()}>
                <span>What you</span> <TrackAccent>will learn</TrackAccent>
              </h2>
              {track.overview.map((para) => (
                <p key={para} className="text-[17px] leading-[1.6] text-text-7 w760:text-base">
                  {para}
                </p>
              ))}
            </Reveal>
          ) : (
            <Reveal as="h2" className={trackHeadingClass()}>
              <span>What you</span> <TrackAccent>will learn</TrackAccent>
            </Reveal>
          )}

          <div className="grid w-full grid-cols-3 gap-6 w1120:grid-cols-2 w760:grid-cols-1 w760:gap-4">
            {track.outcomes.map(([title, body], i) => (
              <Reveal
                as="article"
                key={title}
                index={i}
                className="flex flex-col gap-2.5 rounded-[18px] bg-surface-tint p-[26px] transition-[transform,box-shadow] duration-[250ms] ease-(--ease-brand) hover:-translate-y-[3px] hover:shadow-[var(--shadow-md)]"
              >
                <span className="font-display text-[15px] font-extrabold text-blue-6">
                  {pad(i + 1)}
                </span>
                <h3 className="font-display text-[19px] font-bold text-dark">{title}</h3>
                <p className="text-[14.5px] leading-[1.55] text-text-8">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- how the weeks run */}
      <section className="bg-surface-tint">
        <div className={`shell ${SECTION}`}>
          <Reveal as="h2" className={trackHeadingClass()}>
            <span>How the</span> <TrackAccent>{WEEKS} weeks run</TrackAccent>
          </Reveal>

          <div className="grid w-full grid-cols-4 gap-5 w1120:grid-cols-2 w760:grid-cols-1 w760:gap-3.5">
            {track.phases.map((phase, i) => (
              <Reveal
                as="article"
                key={phase.name}
                index={i}
                /* On a tinted band the cards invert to white so they stay readable. */
                className="flex flex-col gap-2 rounded-[18px] border border-hairline-2 bg-white p-6 transition-[transform,box-shadow] duration-[250ms] ease-(--ease-brand) hover:-translate-y-[3px] hover:shadow-[var(--shadow-md)]"
              >
                <span className="text-xs font-bold tracking-[0.6px] text-blue-6">{phase.weeks}</span>
                <h3 className="font-display text-xl font-bold text-dark">{phase.name}</h3>
                <p className="text-sm leading-[1.55] text-text-8">{phase.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ curriculum */}
      <section className="bg-white" id="curriculum">
        <div className={`shell ${SECTION}`}>
          <Reveal className="flex flex-col gap-3">
            <h2 className={trackHeadingClass()}>
              <span>Inside the</span> <TrackAccent>curriculum</TrackAccent>
            </h2>
            <p className="max-w-[620px] text-[17px] leading-[1.55] text-text-8">
              {track.curriculum.length} modules across {WEEKS} weeks. Each one ends with something
              you can do, not something you have heard of.
            </p>
          </Reveal>

          <Curriculum entries={track.curriculum} />
        </div>
      </section>

      {/* -------------------------------------------------------- capstone */}
      <section className="bg-blue-6">
        <div className="shell flex flex-col items-start gap-6 py-[72px] w760:py-12">
          <Reveal
            as="span"
            className="rounded-[var(--radius-pill)] bg-blue-5 px-3.5 py-[7px] text-[11px] font-bold tracking-[1px] text-white"
          >
            THE CAPSTONE
          </Reveal>
          <Reveal as="h2" className={trackHeadingClass(true)}>
            <span>What you</span> <TrackAccent onBlue>will build</TrackAccent>
          </Reveal>
          <Reveal
            as="p"
            className="max-w-[840px] text-[17px] leading-[1.6] text-blue-2 w760:text-base"
          >
            {track.capstone}
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------- who this is for */}
      <section className="bg-white">
        <div className={`shell ${SECTION}`}>
          <Reveal as="h2" className={trackHeadingClass()}>
            <span>Who this</span> <TrackAccent>is for</TrackAccent>
          </Reveal>

          <div className="grid w-full grid-cols-2 gap-6 w980:grid-cols-1">
            {[
              ['A good fit if you…', track.goodFit],
              ['What you need to start', track.requirements],
            ].map(([title, items], i) => (
              <Reveal
                key={title}
                index={i}
                className="flex flex-col gap-4 rounded-[20px] bg-surface-tint p-8 w760:p-6"
              >
                <h3 className="font-display text-[22px] font-bold text-dark w760:text-[19px]">
                  {title}
                </h3>
                <ul className="flex flex-col gap-4">
                  {items.map((item) => (
                    <li key={item} className={BULLET}>
                      <span aria-hidden="true" className="flex-none font-bold text-blue-6">
                        &ndash;
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- career pathways */}
      {track.careers && track.careers.length ? (
        <section className="bg-white">
          <div className={`shell ${SECTION}`}>
            <Reveal as="h2" className={trackHeadingClass()}>
              <span>Career</span> <TrackAccent>Pathways</TrackAccent>
            </Reveal>
            <Reveal className="flex w-full flex-wrap gap-3">
              {track.careers.map((career) => (
                <span
                  key={career}
                  className="rounded-[var(--radius-pill)] border border-blue-2 bg-blue-pale px-[18px] py-[11px] font-display text-sm font-bold text-blue-ink transition-[transform,box-shadow] duration-200 ease-(--ease-brand) hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] w760:px-3.5 w760:py-[9px] w760:text-[13px]"
                >
                  {career}
                </span>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* ----------------------------------------------------------- tools */}
      <section className="bg-text-1">
        <div className="shell flex flex-col items-start gap-6 py-[72px] w760:py-12">
          <span className="text-xs font-bold tracking-[1.2px] text-text-8">TOOLS YOU WILL USE</span>
          <div className="flex flex-wrap gap-3">
            {track.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-[var(--radius-pill)] bg-white px-[18px] py-[11px] text-sm font-semibold text-dark transition-[transform,box-shadow] duration-200 ease-(--ease-brand) hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- other tracks */}
      <section className="bg-surface-tint">
        <div className={`shell ${SECTION}`}>
          <Reveal as="h2" className={trackHeadingClass()}>
            <span>The other</span> <TrackAccent>{numberWord(others.length)} tracks</TrackAccent>
          </Reveal>

          <div className="grid w-full grid-cols-3 gap-5 w1120:grid-cols-2 w760:grid-cols-1 w760:gap-3.5">
            {others.map((other, i) => (
              <Reveal
                as="a"
                key={other.slug}
                index={i}
                href={`/tracks/${other.slug}`}
                className="group/track flex flex-col gap-2 rounded-[18px] border border-hairline-2 bg-white p-6 transition-[transform,box-shadow,border-color] duration-[250ms] ease-(--ease-brand) hover:-translate-y-1 hover:border-blue-2 hover:shadow-[var(--shadow-md)]"
              >
                <span className="font-display text-lg leading-[1.3] font-bold text-dark">
                  {other.name}
                </span>
                <span className="text-[13px] font-medium text-text-8">
                  {WEEKS} weeks &middot; Onsite
                </span>
                <span className="mt-2 flex items-center gap-2 text-[13px] font-bold text-blue-6">
                  {/* The exported arrow SVG is white-filled for blue buttons,
                      so this light card uses the text arrow, which inherits
                      the link colour. */}
                  {'See the track '}
                  <span
                    aria-hidden="true"
                    className="text-[15px] transition-[translate] duration-200 ease-(--ease-brand) group-hover/track:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta id="apply" subject="someone" />
    </>
  );
}
