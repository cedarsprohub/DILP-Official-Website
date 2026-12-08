'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from '@/components/Reveal';
import { heading2Class, Accent } from '@/components/Heading2';
import Counter from '@/components/Counter';

/* The Vimeo id (or a full vimeo.com URL) for the directors' message. Left
   empty, the poster and its "coming soon" note show instead. */
const VIMEO = '1223765380';

/* Accepts a bare id, a vimeo.com/123 URL, or an unlisted vimeo.com/123/hash. */
function vimeoEmbedUrl(value) {
  if (!value) return '';
  const match = String(value).trim().match(/(\d{6,})(?:[/?]([0-9a-zA-Z]+))?/);
  if (!match) return '';
  const params =
    'badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&title=0&byline=0&portrait=0';
  return `https://player.vimeo.com/video/${match[1]}?${match[2] ? `h=${match[2]}&` : ''}${params}`;
}

const STATS = [
  { to: 97, label: 'APPLICATIONS RECEIVED', tone: 'bg-white text-black' },
  { to: 44, label: 'ADMITTED', tone: 'bg-peach-1 text-peach-ink' },
  { to: 32, label: 'GRADUATED', tone: 'bg-yellow-6 text-black' },
  { to: 27, label: 'CAPSTONE PROJECTS', tone: 'bg-blue-1 text-blue-7' },
];

export default function Impact() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const src = vimeoEmbedUrl(VIMEO);

  /* The player is torn down on close so the video stops playing. */
  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocus.current?.focus?.();
    };
  }, [open]);

  return (
    <section className="bg-text-1" id="impact">
      <div className="shell flex items-end gap-12 py-20 w1120:flex-col w1120:items-stretch w760:py-14">
        <Reveal className="relative aspect-[720/362] max-h-[560px] min-w-0 flex-[720_1_720px] overflow-hidden rounded-[33.688px] bg-ink w1120:aspect-auto w1120:h-[380px] w1120:flex-[0_0_auto] w760:h-[260px] w760:rounded-[20px]">
          {/* The design places an 834x470 still at (-14,-67) inside 720x362,
              which lands at 12% / 62%. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/evidence-video.webp"
            alt="Adaora and Osa Olomu recording a message from the directors of Cedars Productivity Centre."
            loading="lazy"
            className="absolute inset-0 size-full max-w-none object-cover object-[12%_62%]"
          />

          <button
            type="button"
            aria-label="Play the message from the directors"
            onClick={() => setOpen(true)}
            /* Centred with the individual translate property, so the hover
               grows it with the individual scale: a transform shorthand
               would sit on top of the translate and shift it off centre. */
            className="group/play absolute top-1/2 left-1/2 grid size-[60px] px-1.5 py-px translate-x-[-50%] translate-y-[-50%] place-items-center transition-[scale] duration-[220ms] ease-(--ease-brand) hover:scale-[1.08] focus-visible:scale-[1.08] active:scale-[1.02] after:absolute after:-inset-3.5 after:rounded-full after:border-2 after:border-white/50 after:opacity-0 after:transition-opacity after:duration-[250ms] after:content-[''] hover:after:opacity-100 focus-visible:after:opacity-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="absolute inset-0 size-[60px]" src="/assets/svg/play-button.svg" alt="" aria-hidden="true" />
            <span className="relative grid size-6 place-items-center" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/svg/icon-play.svg" alt="" className="h-auto w-auto max-w-none" />
            </span>
          </button>

          <div className="absolute bottom-6 left-6 flex w-[400px] max-w-[calc(100%-48px)] flex-col gap-1 rounded-2xl bg-[rgba(0,0,0,0.6)] px-5 py-4 backdrop-blur-[4px] w760:bottom-3.5 w760:left-3.5 w760:px-4 w760:py-3">
            <strong className="font-alt text-lg font-semibold text-white w760:text-[15px]">
              Message from the Directors
            </strong>
            <span className="text-[15.3px] text-dark-muted-2 w760:text-[13px]">Adaora &amp; Osa Olomu</span>
            <em className="text-[15.3px] text-green-6 italic w760:text-[13px]">Cedars Productivity Centre</em>
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-[552_1_552px] flex-col gap-7 w1120:flex-[0_0_auto]">
          <Reveal as="h2" className={heading2Class('stack', '', 'text-[36px] w980:text-[30px] w760:text-[26px]')}>
            <span>What Cohort One</span>
            <Accent>actually produced</Accent>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 w760:grid-cols-1">
            {STATS.map((stat, i) => (
              <Reveal
                key={stat.label}
                index={i}
                className={`flex flex-col gap-1 rounded-[18px] px-6 py-[22px] transition-[transform,box-shadow] duration-[220ms] ease-(--ease-brand) hover:-translate-y-[3px] hover:shadow-[var(--shadow-md)] ${stat.tone}`}
              >
                <Counter
                  to={stat.to}
                  className="font-display text-4xl leading-[1.15] font-extrabold tracking-[-1px]"
                />
                <span className="text-xs font-semibold tracking-[0.3px]">{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Video lightbox */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Message from the Directors"
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        className={`fixed inset-0 z-300 grid place-items-center bg-[rgba(10,15,25,0.82)] p-6 backdrop-blur-[6px] transition-[opacity,visibility] duration-[250ms] ease-(--ease-brand) ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {/* A 4:3 player, so the width is capped by the available height too. */}
        <div
          className={`relative w-[min(920px,100%,calc((100vh-96px)*4/3))] overflow-hidden rounded-3xl bg-ink transition-transform duration-[300ms] ease-(--ease-brand) ${
            open ? 'scale-100' : 'scale-[0.96]'
          }`}
        >
          <div className="relative aspect-[4/3] bg-black">
            {open && src ? (
              <iframe
                src={src}
                title="Directors Message"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/img/evidence-video.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 size-full object-cover opacity-40"
                />
                <div className="absolute inset-0 grid place-content-center gap-2 p-6 text-center text-white">
                  <strong className="font-alt text-xl font-semibold">Message from the Directors</strong>
                  <span className="text-sm text-dark-muted-2">Adaora &amp; Osa Olomu: video coming soon.</span>
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            ref={closeRef}
            aria-label="Close video"
            onClick={() => setOpen(false)}
            className="absolute top-3.5 right-3.5 grid size-10 place-items-center rounded-full bg-white/16 text-[22px] leading-none text-white transition-colors duration-200 ease-(--ease-brand) hover:bg-white/30"
          >
            ×
          </button>
        </div>
      </div>
    </section>
  );
}
