'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReveal } from '@/components/Reveal';

/* =========================================================================
   The testimonial carousel.

   Slide widths are written onto the track's own children rather than driven
   from React state, because the slides are handed in as children from a
   server component: the measuring stays in the DOM, exactly as the old
   script did it.
   ========================================================================= */

const GAP = 18;

export default function Carousel({ children, label = 'Testimonials', itemNoun = 'testimonial' }) {
  const reveal = useReveal();
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [pages, setPages] = useState(1);

  /* Two columns only when each still has room to read. */
  const layout = useCallback(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const slides = Array.from(track.children);
    const perView = window.innerWidth <= 980 ? 1 : 2;
    const maxIndex = Math.max(0, slides.length - perView);
    const slideWidth = (viewport.clientWidth - GAP * (perView - 1)) / perView;

    slides.forEach((slide) => {
      slide.style.width = `${slideWidth}px`;
    });

    const next = Math.min(indexRef.current, maxIndex);
    indexRef.current = next;
    track.style.transform = `translate3d(${-next * (slideWidth + GAP)}px, 0, 0)`;

    setIndex(next);
    setPages(maxIndex + 1);
  }, []);

  const go = useCallback(
    (target) => {
      const slides = trackRef.current ? trackRef.current.children.length : 0;
      const perView = window.innerWidth <= 980 ? 1 : 2;
      const maxIndex = Math.max(0, slides - perView);
      indexRef.current = Math.max(0, Math.min(target, maxIndex));
      layout();
    },
    [layout]
  );

  useEffect(() => {
    layout();
    window.addEventListener('resize', layout);

    /* layout() is idempotent, so listen both ways: resize covers the common
       case, and a ResizeObserver catches the viewport changing width without
       the window doing so (zoom, a sibling reflowing). */
    let observer;
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(layout);
      observer.observe(viewportRef.current);
    }

    return () => {
      window.removeEventListener('resize', layout);
      if (observer) observer.disconnect();
    };
  }, [layout]);

  /* Touch swipe */
  const startX = useRef(null);
  const onTouchStart = (event) => {
    startX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event) => {
    if (startX.current === null) return;
    const delta = event.changedTouches[0].clientX - startX.current;
    if (Math.abs(delta) > 48) go(indexRef.current + (delta < 0 ? 1 : -1));
    startX.current = null;
  };

  const ARROW =
    'grid size-11 flex-none place-items-center rounded-[50%] border border-hairline bg-white px-1.5 py-px ' +
    'transition-[background-color,border-color,transform,opacity] duration-200 ease-(--ease-brand) ' +
    'hover:border-blue-2 hover:bg-blue-1 hover:scale-[1.06] ' +
    'disabled:cursor-not-allowed disabled:opacity-[0.32] disabled:hover:scale-100';

  return (
    <>
      <div
        ref={reveal.ref}
        className={`${reveal.className} flex w-full items-center gap-[18px] w760:flex-wrap w760:justify-center`}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') go(indexRef.current - 1);
          if (event.key === 'ArrowRight') go(indexRef.current + 1);
        }}
      >
        <button
          type="button"
          aria-label={`Previous ${itemNoun}`}
          className={ARROW}
          disabled={index === 0}
          onClick={() => go(indexRef.current - 1)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/svg/chevron-left.svg" alt="" aria-hidden="true" className="size-[18px]" />
        </button>

        <div ref={viewportRef} className="min-w-0 flex-1 overflow-hidden w760:order-[-1] w760:flex-[1_1_100%]">
          <div
            ref={trackRef}
            className="flex gap-[18px] transition-transform duration-[450ms] ease-(--ease-brand)"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {children}
          </div>
        </div>

        <button
          type="button"
          aria-label={`Next ${itemNoun}`}
          className={ARROW}
          disabled={index >= pages - 1}
          onClick={() => go(indexRef.current + 1)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/svg/chevron-right.svg" alt="" aria-hidden="true" className="size-[18px]" />
        </button>
      </div>

      <div
        role="tablist"
        aria-label={`${label} pages`}
        className="gap-2"
        style={{ display: pages > 1 ? 'flex' : 'none' }}
      >
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`Go to ${itemNoun} ${i + 1}`}
            aria-current={String(i === index)}
            onClick={() => go(i)}
            /* Width, radius and fill each appear once: a second utility for
               the same property would be settled by Tailwind's stylesheet
               order rather than by this ternary. */
            className={`h-2 px-1.5 py-px transition-[background-color,width] duration-200 ease-(--ease-brand) ${
              i === index ? 'w-[22px] rounded-[4px] bg-blue-6' : 'w-2 rounded-[50%] bg-text-2'
            }`}
          />
        ))}
      </div>
    </>
  );
}
