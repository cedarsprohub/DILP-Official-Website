import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Button from '@/components/Button';
import Library from '@/components/articles/Library';
import { articles, TOPICS, fullArticles } from '@/lib/articles';
import { ORG_NAME } from '@/lib/site';

const feature = articles.find((a) => a.featured);
const featureArt = feature ? fullArticles[feature.slug] : null;

export const metadata = {
  title: `DILP Articles | ${ORG_NAME}`,
  description: 'Write-ups from the sessions, visits and ideas behind the DILP programme.',
  openGraph: {
    title: `DILP Articles | ${ORG_NAME}`,
    description: 'Write-ups from the sessions, visits and ideas behind the DILP programme.',
    images: [`/assets/img/${(featureArt && featureArt.image) || 'article-ambrose-hero.webp'}`],
  },
};

export default function ArticlesHub() {
  return (
    <>
      <section className="bg-white">
        <div className="shell flex flex-col gap-9 pt-[34px] pb-16 w760:pt-6 w760:pb-12">
          <nav
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-text-8"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors duration-[180ms] ease-(--ease-brand) hover:text-blue-6">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-dark">
              DILP Articles
            </span>
          </nav>

          <div className="flex items-end gap-20 w1120:flex-col w1120:items-start w1120:gap-7">
            <div className="flex min-w-0 flex-auto flex-col gap-3.5 w1120:flex-[0_0_auto]">
              <span className="text-sm font-semibold text-blue-6">DILP ARTICLES</span>
              <h1 className="font-display text-[66px] leading-[1.08] font-extrabold text-ink w980:text-[48px] w760:text-[34px]">
                Stories from
                <br />
                <span className="text-blue-6">the programme</span>
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block size-3.5 rounded-[50%] bg-yellow-6 align-middle"
                />
              </h1>
            </div>
          </div>

          {/* ------------------------------------------------- in focus */}
          <Reveal
            as="article"
            className="flex min-h-[470px] overflow-hidden rounded-[28px] bg-blue-6 w1120:flex-col"
          >
            <div className="flex min-w-0 flex-[610_1_610px] flex-col justify-between gap-8 p-[42px] w1120:flex-[0_0_auto] w760:p-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-[var(--radius-pill)] bg-yellow-6 px-3 py-1.5 text-sm font-semibold text-blue-10">
                  IN FOCUS
                </span>
                <span className="text-sm text-white">{feature.featuredMeta}</span>
              </div>

              <div className="flex flex-col gap-[18px] text-white">
                <h2 className="font-display text-[44px] leading-[1.14] font-extrabold w980:text-[34px] w760:text-[27px]">
                  <Link
                    href={`/articles/${feature.slug}`}
                    className="text-inherit after:absolute after:inset-0 after:z-1 after:content-['']"
                  >
                    {feature.title}
                  </Link>
                </h2>
                <p className="text-lg leading-[1.48]">{feature.featuredSummary}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <Button href={`/articles/${feature.slug}`} variant="yellow" size="feature" className="relative z-2">
                  Read the takeaways &rarr;
                </Button>
                <span className="text-sm text-white">{feature.featuredMeta}</span>
              </div>
            </div>

            <div className="relative min-w-0 flex-[710_1_710px] w1120:h-80 w1120:flex-[0_0_auto] w760:h-60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/assets/img/${featureArt ? featureArt.image : feature.image}`}
                alt={featureArt ? featureArt.imageAlt : feature.imageAlt}
                loading="lazy"
                className="size-full object-cover"
              />
              <span className="absolute bottom-5 left-5 rounded-[var(--radius-pill)] bg-white px-3.5 py-[9px] text-xs text-blue-10">
                {featureArt ? featureArt.captionLeft : 'DILP programme photography'}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <Library articles={articles} topics={TOPICS} />
    </>
  );
}
