import Link from 'next/link';

/* =========================================================================
   The policy pages: one plain, readable column of numbered clauses.

   Nothing animates and nothing is hidden until a script runs, because a
   policy has to be readable and quotable the moment it loads, scripts
   blocked or not.

   A section's blocks come in two shapes:
     ['p', 'a paragraph']
     ['list', [item, ...]]
   where an item is either a string, or a [label, rest] pair whose label is
   set in bold ahead of the rest.
   ========================================================================= */

const PROSE = 'text-lg leading-[1.55] text-text-8 w760:text-base';

function Item({ item }) {
  if (Array.isArray(item)) {
    return (
      <>
        <strong className="font-semibold text-ink">{item[0]}</strong> {item[1]}
      </>
    );
  }
  return item;
}

function Block({ block }) {
  if (block[0] === 'list') {
    return (
      <ul className="flex list-none flex-col gap-2.5 pl-1">
        {block[1].map((item, i) => (
          <li
            key={i}
            className={`relative pl-[26px] before:absolute before:top-[13px] before:left-1 before:size-[7px] before:rounded-[50%] before:bg-blue-6 before:content-[''] ${PROSE}`}
          >
            <Item item={item} />
          </li>
        ))}
      </ul>
    );
  }
  return <p className={PROSE}>{block[1]}</p>;
}

export default function LegalDoc({ doc }) {
  return (
    <section className="bg-white">
      <div className="shell flex flex-col items-center pt-[34px] pb-20 w760:pt-6 w760:pb-14">
        <div className="flex w-full max-w-[820px] flex-col gap-10 w760:gap-8">
          <div className="flex flex-col gap-6">
            <nav
              className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-text-8"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="transition-colors duration-[180ms] ease-(--ease-brand) hover:text-blue-6"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-dark">
                {doc.title}
              </span>
            </nav>

            <h1 className="font-display text-5xl leading-[1.1] font-extrabold text-ink w980:text-4xl w760:text-[30px]">
              {doc.title}
            </h1>

            <p className="text-base font-medium text-text-7">
              Cedars Productivity Centre. Last updated {doc.updated}.
            </p>

            <hr className="m-0 h-px w-full border-0 bg-text-2" />
          </div>

          {doc.sections.map((section, i) => (
            <section key={section.heading} className="flex flex-col gap-[18px]">
              <h2 className="font-display text-[22px] leading-[1.3] font-extrabold text-ink">
                {/* The closing "Monitoring and review" carries no number, so
                    the count comes from the section rather than its index. */}
                {section.unnumbered ? section.heading : `${i + 1}. ${section.heading}`}
              </h2>
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
