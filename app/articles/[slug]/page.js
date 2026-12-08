import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleCard from '@/components/articles/ArticleCard';
import Contents from '@/components/articles/Contents';
import ShareLink from '@/components/articles/ShareLink';
import { articles, fullArticles } from '@/lib/articles';
import { pad, ORG_NAME } from '@/lib/site';

export function generateStaticParams() {
  return Object.keys(fullArticles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = fullArticles[slug];
  if (!article) return {};

  /* The old suffix was "| DILP Articles", which at least named the
     programme. A bare "| Articles" would leave this the one page on the site
     whose tab says nothing about whose site it is, so the centre comes
     along, as it does in the hub's own title. */
  const title = `${article.title.join(' ')} | Articles | ${ORG_NAME}`;
  return {
    title,
    description: article.standfirst,
    openGraph: {
      title,
      description: article.standfirst,
      images: [`/assets/img/${article.image || 'track-cyber-hero.webp'}`],
    },
  };
}

const LABEL = 'text-sm font-semibold text-blue-6';
const PROSE_P = 'text-lg leading-[1.48] text-text-8 w760:text-base';
const PROSE_H2 =
  'font-display text-[28px] leading-[1.25] font-extrabold text-ink w760:text-[23px]';

/* Each section's blocks come in four shapes:
     ['p', 'a paragraph']
     ['list', ['first item', 'second item']]
     ['quote', 'a pulled line']
     ['figure', 'file.webp', 'alt text', 'caption']
   The caption is carried in the data as a note to editors and is not
   printed under the picture. */
function Block({ block }) {
  const [kind] = block;

  if (kind === 'list') {
    return (
      <ul className="flex list-none flex-col gap-2.5 pl-1">
        {block[1].map((item) => (
          <li
            key={item}
            className="relative pl-[26px] text-lg leading-[1.48] text-text-8 before:absolute before:top-[11px] before:left-1 before:size-[7px] before:rounded-[50%] before:bg-blue-6 before:content-[''] w760:text-base"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  if (kind === 'quote') {
    return (
      <blockquote className="my-1 border-l-4 border-yellow-6 py-1 pl-[22px] font-display text-[22px] leading-[1.35] font-bold tracking-[-0.3px] text-ink w760:pl-4 w760:text-[19px]">
        {block[1]}
      </blockquote>
    );
  }

  if (kind === 'figure') {
    return (
      <figure className="flex flex-col">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/assets/img/${block[1]}`}
          alt={block[2]}
          loading="lazy"
          className="block h-auto w-full rounded-[18px]"
        />
      </figure>
    );
  }

  return <p className={PROSE_P}>{block[1]}</p>;
}

function Section({ section }) {
  return (
    <section className="flex flex-col gap-[18px]" id={section.id}>
      <h2 className={PROSE_H2}>{section.heading}</h2>
      {section.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </section>
  );
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = fullArticles[slug];
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const [first, ...rest] = article.sections;
  const headline = article.title.join(' ');

  return (
    <>
      {/* ----------------------------------------------------------- intro */}
      <section className="bg-white">
        <div className="shell flex flex-col gap-8 pt-[34px] pb-11 w760:pt-6 w760:pb-8">
          <nav
            className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-text-8"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors duration-[180ms] ease-(--ease-brand) hover:text-blue-6">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/articles" className="transition-colors duration-[180ms] ease-(--ease-brand) hover:text-blue-6">
              Articles
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-dark">
              {article.topic}
            </span>
          </nav>

          <div className="flex max-w-[1080px] flex-col gap-[22px]">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="cursor-default rounded-[var(--radius-pill)] bg-surface-soft px-3 py-1 text-sm font-semibold text-blue-6">
                {article.topic}
              </span>
              <span className={LABEL}>{article.series}</span>
            </div>

            <h1 className="font-display text-[64px] leading-[1.1] font-extrabold text-ink w980:text-[46px] w760:text-[32px]">
              {article.title.map((line, i) => (
                <span key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </h1>

            <p className="max-w-[860px] text-xl leading-[1.48] text-text-8 w760:text-[17px]">
              {article.standfirst}
            </p>

            <div className="flex flex-wrap items-center gap-[18px] text-sm text-text-6">
              <span className="font-semibold text-blue-6">{article.byline}</span>
              <span>{article.meta}</span>
              <ShareLink title={headline} className="font-semibold text-blue-6">
                Share on WhatsApp &#8599;
              </ShareLink>
            </div>
          </div>

          {article.image ? (
            <figure className="flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/assets/img/${article.image}`}
                alt={article.imageAlt}
                className="h-[440px] w-full rounded-3xl object-cover object-[center_28%] w760:h-60 w760:rounded-2xl"
              />
            </figure>
          ) : null}
        </div>
      </section>

      {/* --------------------------------------------------------- reading */}
      <section className="bg-white">
        <div className="shell flex gap-16 pt-3 pb-20 w1120:flex-col w1120:gap-10 w760:pt-2 w760:pb-14">
          <aside className="sticky top-28 flex flex-[0_0_240px] flex-col gap-[30px] self-start w1120:static w1120:flex-[0_0_auto]">
            <Contents items={article.contents} />

            <div className="flex flex-col gap-4 rounded-2xl bg-blue-1 p-[22px]">
              <span className={LABEL}>{article.lens.label}</span>
              <p className="text-base text-ink">{article.lens.format}</p>
              <p className="text-xs text-text-7">{article.lens.note}</p>
            </div>

            <Link href="/articles" className="text-sm font-semibold text-blue-6">
              &larr; All articles
            </Link>
          </aside>

          <div className="flex min-w-0 max-w-[856px] flex-1 flex-col gap-[34px]">
            <Section section={first} />

            <div className="flex flex-col gap-5 rounded-[20px] bg-blue-1 p-7 w760:p-[22px]" id="key-takeaways">
              <h2 className="font-display text-[25px] font-extrabold text-blue-6">
                {article.takeaways.title}
              </h2>
              {article.takeaways.items.map(([principle, explanation], i) => (
                <div key={principle} className="flex gap-4">
                  <span className="flex-none font-display text-xl font-extrabold text-blue-6">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <p className="text-lg leading-[1.4] font-semibold text-blue-10">{principle}</p>
                    <p className="mt-[5px] text-base leading-[1.4] text-text-8">{explanation}</p>
                  </div>
                </div>
              ))}
            </div>

            {rest.map((section) => (
              <Section key={section.id} section={section} />
            ))}

            <div className="flex flex-col gap-[18px] rounded-[20px] bg-[#fffaef] p-[30px] w760:p-[22px]" id="next-step">
              <span className={LABEL}>{article.reflection.label}</span>
              <h2 className="font-display text-[28px] font-extrabold text-ink w760:text-[23px]">
                {article.reflection.heading}
              </h2>
              {article.reflection.prompts.map((prompt) => (
                <p key={prompt} className={PROSE_P}>
                  {prompt}
                </p>
              ))}
              {/* text-[gray] only reproduces the browser default the old
                  page left in place on an <hr>; nothing here paints with it. */}
              <hr className="m-0 h-px w-full border-0 bg-text-2 text-[gray]" />
              {/* Smaller than the prompts above it, but on their leading. */}
              <p className="text-base leading-[1.48] font-semibold text-blue-6">
                {article.reflection.followUp}
              </p>
            </div>

            {article.closing ? <p className={PROSE_P}>{article.closing}</p> : null}

            {article.about ? (
              <aside className="flex flex-col items-start gap-3 rounded-[20px] border border-hairline-2 bg-surface-tint p-7 w760:p-[22px]">
                <span className={LABEL}>ABOUT THE SPEAKER</span>
                <h2 className="font-display text-[22px] font-extrabold text-ink">
                  {article.about.name}
                </h2>
                <p className="text-base leading-[1.55] text-text-7">{article.about.text}</p>
                <a
                  href={article.about.linkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-[15px] font-bold text-blue-6 underline underline-offset-[3px]"
                >
                  {article.about.linkLabel} &nearr;
                </a>
              </aside>
            ) : null}

            <div className="flex flex-wrap justify-between gap-3 border-t border-text-2 pt-5 text-sm text-text-6">
              <span>{article.credit}</span>
              <ShareLink title={headline} className="font-semibold text-blue-6">
                Share this article on WhatsApp &#8599;
              </ShareLink>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- related */}
      {related.length ? (
        <section className="bg-white">
          <div className="shell flex flex-col gap-9 pt-16 pb-[72px] w760:py-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-[38px] font-extrabold text-ink w980:text-[30px]">
                Keep learning
              </h2>
              <Link href="/articles" className="text-base font-semibold text-blue-6">
                All articles &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-x-7 gap-y-[46px] w1120:grid-cols-2 w760:grid-cols-1 w760:gap-8">
              {related.map((item, i) => (
                <ArticleCard key={item.slug} article={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
