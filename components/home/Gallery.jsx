import Reveal from '@/components/Reveal';

/* Tiles in a row share one height, so it scales with the content width
   rather than being locked to an aspect ratio (200/1320 and 420/1320). */
const TILE = 'h-[calc((100vw-2*var(--gutter))*0.1515)] min-h-[150px] w760:h-[180px]';
const WIDE = 'h-[calc((100vw-2*var(--gutter))*0.3182)] max-h-[620px] w980:h-[300px] w760:h-[240px]';

const ROWS = [
  {
    cols: 'grid-cols-[340fr_600fr_340fr] w980:grid-cols-2 w760:grid-cols-1',
    /* The middle tile of the top row takes the full width once the row
       drops to two columns. */
    span: 1,
    tiles: [
      {
        src: '/assets/img/gallery-1.webp',
        alt: 'A speaker presenting at an Innovate Sparks session.',
        position: 'object-[center_32%]',
      },
      {
        src: '/assets/img/gallery-2.webp',
        alt: 'A facilitator addressing a full room of participants.',
        position: 'object-[center_30%]',
      },
      {
        src: '/assets/img/gallery-3.webp',
        alt: 'A participant standing beside a wooden feature wall.',
        position: 'object-[58%_34%]',
      },
    ],
  },
  {
    cols: '',
    span: -1,
    wide: true,
    tiles: [
      {
        src: '/assets/img/gallery-4.webp',
        alt: 'The full DILP cohort posing together in front of a Disruptive Thinking banner.',
        position: 'object-[center_44%]',
      },
    ],
  },
  {
    cols: 'grid-cols-[340fr_340fr_600fr] w980:grid-cols-2 w760:grid-cols-1',
    span: 2,
    tiles: [
      {
        src: '/assets/img/gallery-5.webp',
        alt: 'Three participants listening attentively during a session.',
        position: 'object-[center_24%]',
      },
      {
        src: '/assets/img/gallery-6.webp',
        alt: 'A participant setting up a presentation in the training room.',
        position: 'object-[center_46%]',
      },
      {
        src: '/assets/img/gallery-7.webp',
        alt: 'A participant speaking into a microphone during a habits session.',
        position: 'object-[center_32%]',
      },
    ],
  },
];

export default function Gallery() {
  return (
    <section className="bg-white" aria-label="Life on the programme">
      <div className="shell flex flex-col gap-5 py-[88px] w760:py-14">
        {ROWS.map((row, r) => (
          <div key={r} className={`grid gap-5 ${row.cols}`}>
            {row.tiles.map((tile, i) => (
              <Reveal
                key={tile.src}
                index={i}
                className={`group relative overflow-hidden rounded-3xl bg-text-1 ${
                  row.wide ? WIDE : TILE
                } ${i === row.span ? 'w980:col-span-2 w760:col-auto' : ''}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  className={`absolute inset-0 size-full max-w-none object-cover transition-transform duration-700 ease-(--ease-brand) group-hover:scale-[1.06] ${tile.position}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,64,161,0)_45%,rgba(0,36,92,0.34))] opacity-0 transition-opacity duration-[350ms] ease-(--ease-brand) group-hover:opacity-100"
                />
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
