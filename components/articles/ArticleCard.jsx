'use client';

import Link from 'next/link';
import { useReveal } from '@/components/Reveal';

/* =========================================================================
   A card in the article library.

   Only some articles have been written. The rest keep the designed card
   but are not links, so the hub has no dead ends; their photography is
   desaturated and the footer reads "Coming soon".
   ========================================================================= */

export default function ArticleCard({ article, index = 0 }) {
  const { slug, topic, readTime, title, summary, image, imageAlt, published } = article;
  const href = `/articles/${slug}`;
  const reveal = useReveal(index);

  /* An article may go up before its photography arrives. */
  const media = image ? (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/assets/img/${image}`}
        alt={imageAlt}
        loading="lazy"
        className={`size-full object-cover transition-transform duration-[600ms] ease-(--ease-brand) ${
          published ? 'group-hover/card:scale-[1.05]' : 'opacity-85 saturate-[0.45]'
        }`}
      />
    </>
  ) : null;

  const mediaClass =
    'block h-[230px] overflow-hidden rounded-2xl bg-text-1 w760:h-[200px]' +
    (published ? '' : ' cursor-default');

  return (
    <article
      ref={reveal.ref}
      style={reveal.style}
      className={`${reveal.className} group/card relative flex flex-col gap-5`}
    >
      {image ? (
        published ? (
          <Link href={href} className={mediaClass}>
            {media}
          </Link>
        ) : (
          <span className={mediaClass}>{media}</span>
        )
      ) : null}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-blue-6">{topic}</span>
          <span className="text-text-6">{readTime}</span>
        </div>

        {/* Title and summary sit closer together than the rest of the card. */}
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display text-[25px] leading-[1.25] font-extrabold text-ink">
            {published ? (
              /* The pseudo-element stretches the link over the whole card. */
              <Link href={href} className="text-inherit after:absolute after:inset-0 after:z-1 after:content-['']">
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>

          <p className="text-base leading-[1.4] text-text-7">{summary}</p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1.5">
          {published ? (
            <span className="text-sm font-semibold text-blue-6">Read takeaways &rarr;</span>
          ) : (
            <>
              <span className="text-sm font-semibold text-text-6">Coming soon</span>
              <span className="text-xs text-text-6">Planned article</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
