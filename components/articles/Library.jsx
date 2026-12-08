'use client';

import { useMemo, useState } from 'react';
import ArticleCard from './ArticleCard';

/* =========================================================================
   The article library: topic chips and a search box filtering the grid.

   The old script hid cards in place by matching the rendered text of each
   one. Here the same match runs over the article records, which is the
   same test against the same words.
   ========================================================================= */

function haystack(article) {
  return [article.topic, article.readTime, article.title, article.summary]
    .join(' ')
    .toLowerCase();
}

export default function Library({ articles, topics }) {
  const [topic, setTopic] = useState(topics[0]);
  const [term, setTerm] = useState('');

  const shown = useMemo(() => {
    const needle = term.trim().toLowerCase();
    return articles.filter((article) => {
      const topicOk = topic === topics[0] || article.topic === topic;
      const termOk = !needle || haystack(article).includes(needle);
      return topicOk && termOk;
    });
  }, [articles, topics, topic, term]);

  return (
    <section className="bg-white">
      <div className="shell flex flex-col gap-9 pt-5 pb-20 w760:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[38px] font-extrabold text-ink w980:text-[30px]">
              Keep learning. Keep growing.
            </h2>
          </div>

          <label className="relative w-[292px] max-w-full">
            <span className="sr-only">Search leadership articles</span>
            <input
              type="search"
              placeholder="Search leadership articles"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              className="h-12 w-full rounded-[var(--radius-pill)] border border-text-2 bg-white pr-11 pl-[18px] font-body text-sm font-normal text-ink placeholder:text-text-6 focus:outline-2 focus:outline-offset-1 focus:outline-blue-5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-[18px] translate-y-[-50%] text-[22px] text-blue-6"
            >
              &#8981;
            </span>
          </label>
        </div>

        <div className="flex flex-wrap gap-3" role="group" aria-label="Browse by topic">
          {topics.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setTopic(name)}
              aria-pressed={name === topic}
              className={`rounded-[var(--radius-pill)] px-3 py-1 text-sm font-semibold transition-[background-color,color] duration-[180ms] ease-(--ease-brand) ${
                name === topic
                  ? 'bg-blue-6 text-white'
                  : 'bg-surface-soft text-blue-6 hover:bg-blue-1'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-text-6">
          <span>
            Showing {shown.length} of {articles.length} articles
          </span>
          <span>Sorted by: most recent</span>
        </div>

        <div className="grid grid-cols-3 gap-x-7 gap-y-[46px] w1120:grid-cols-2 w760:grid-cols-1 w760:gap-8">
          {shown.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="text-base text-text-7">No articles match that search yet.</p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 text-sm text-text-6">
          <span>
            Showing {shown.length} of {articles.length}
          </span>
          <span>New articles are added as the programme runs.</span>
        </div>
      </div>
    </section>
  );
}
