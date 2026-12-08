'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import Button from './Button';
import { tracks } from '@/lib/tracks';
import { TRACK_COUNT_WORD } from '@/lib/site';

const NAV_LINK =
  'relative inline-flex items-center gap-1 py-1 text-sm font-medium text-ink transition-colors duration-[180ms] ' +
  'ease-(--ease-brand) hover:text-blue-6 ' +
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-sm after:bg-blue-6 " +
  'after:origin-left after:scale-x-0 after:transition-transform after:duration-[220ms] after:ease-(--ease-brand) ' +
  'after:content-[""] hover:after:scale-x-100 aria-[current=page]:after:scale-x-100';

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [programmesOpen, setProgrammesOpen] = useState(false);
  const groupRef = useRef(null);
  const toggleRef = useRef(null);

  /* The header gains a shadow once the page has moved under it. */
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Escape and any click outside close the Programmes menu. */
  useEffect(() => {
    const onClick = (event) => {
      if (groupRef.current && !groupRef.current.contains(event.target)) setDropOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setDropOpen((open) => {
          if (open) toggleRef.current?.focus();
          return false;
        });
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  /* Widening past the mobile breakpoint puts the desktop nav back, so the
     panel must not be left open behind it. */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* A route change closes whatever was open. */
  useEffect(() => {
    setMenuOpen(false);
    setDropOpen(false);
    setProgrammesOpen(false);
  }, [pathname]);

  const isTrack = pathname?.startsWith('/tracks');
  const current = (href, extra = false) =>
    pathname === href || extra ? 'page' : undefined;

  /* Hover previews the menu, but only where there is a real pointer. */
  const hoverCapable = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (min-width: 981px)').matches;

  return (
    <header
      className={`sticky top-0 z-100 border-b border-text-1 bg-white transition-shadow duration-[250ms] ease-(--ease-brand) ${
        stuck ? 'shadow-[0_10px_30px_-22px_rgba(25,28,30,0.8)]' : ''
      }`}
    >
      <div className="shell flex h-[88px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-[30px] w981up:flex" aria-label="Primary">
          <Link href="/" className={NAV_LINK} aria-current={current('/')}>
            Home
          </Link>

          <div
            className="relative"
            ref={groupRef}
            onMouseEnter={() => hoverCapable() && setDropOpen(true)}
            onMouseLeave={() => hoverCapable() && setDropOpen(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDropOpen(false);
            }}
          >
            <button
              type="button"
              ref={toggleRef}
              className={NAV_LINK}
              aria-expanded={dropOpen}
              aria-haspopup="true"
              aria-controls="programmes-menu"
              aria-current={isTrack ? 'page' : undefined}
              onClick={() => setDropOpen((open) => !open)}
            >
              Programmes
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={`h-[18px] w-[14px] transition-transform duration-200 ease-(--ease-brand) ${
                  dropOpen ? 'rotate-180' : ''
                }`}
                src="/assets/svg/nav-chevron.svg"
                alt=""
                aria-hidden="true"
              />
            </button>

            <div
              id="programmes-menu"
              role="menu"
              className={`absolute top-[calc(100%+18px)] left-1/2 min-w-[300px] -translate-x-1/2 rounded-[18px] border border-text-1 bg-white p-2.5 shadow-[var(--shadow-lg)] transition-[opacity,transform,visibility] duration-200 ease-(--ease-brand) ${
                dropOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0'
              }`}
            >
              <span className="block px-3 pt-1.5 pb-2.5 text-[10px] font-bold tracking-[1.2px] text-text-6">
                {TRACK_COUNT_WORD.toUpperCase()} TRACKS
              </span>
              {tracks.map((t) => (
                <Link
                  key={t.slug}
                  role="menuitem"
                  href={`/tracks/${t.slug}`}
                  aria-current={pathname === `/tracks/${t.slug}` ? 'page' : undefined}
                  className="group/item flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-[160ms] ease-(--ease-brand) hover:bg-blue-1 hover:text-blue-6"
                  onClick={() => setDropOpen(false)}
                >
                  {t.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/articles" className={NAV_LINK} aria-current={current('/articles')}>
            DILP Articles
          </Link>
          <Link href="/get-involved" className={NAV_LINK} aria-current={current('/get-involved')}>
            Get Involved
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/get-involved" variant="blue" size="nav" className="hidden w981up:inline-flex">
            Get involved
          </Button>

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-xl border border-text-2 w981up:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`relative block h-0.5 w-[18px] rounded-sm transition-colors duration-200 ease-(--ease-brand) ${
                menuOpen ? 'bg-transparent' : 'bg-ink'
              } before:absolute before:left-0 before:h-0.5 before:w-[18px] before:rounded-sm before:bg-ink before:transition-transform before:duration-[240ms] before:ease-(--ease-brand) before:content-[''] after:absolute after:left-0 after:h-0.5 after:w-[18px] after:rounded-sm after:bg-ink after:transition-transform after:duration-[240ms] after:ease-(--ease-brand) after:content-[''] ${
                menuOpen
                  ? 'before:top-[-6px] before:translate-y-1.5 before:rotate-45 after:top-1.5 after:-translate-y-1.5 after:-rotate-45'
                  : 'before:top-[-6px] after:top-1.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* The mobile menu mirrors the desktop nav exactly: the same four
          destinations, with Programmes expanding to the track list. */}
      <div
        id="mobile-nav"
        className={`border-t border-text-1 bg-white w981up:hidden ${menuOpen ? 'block' : 'hidden'}`}
      >
        <div className="shell">
          <ul className="pt-3">
            <li>
              <Link
                href="/"
                className="block w-full border-b border-text-1 py-3.5 text-left text-base font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>

            <li>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 border-b border-text-1 py-3.5 text-left text-base font-semibold"
                aria-expanded={programmesOpen}
                aria-controls="mobile-programmes"
                onClick={() => setProgrammesOpen((open) => !open)}
              >
                Programmes
                <span className="text-xl leading-none font-normal text-text-6" aria-hidden="true">
                  {programmesOpen ? '−' : '+'}
                </span>
              </button>
              <div
                id="mobile-programmes"
                role="region"
                aria-label="Tracks"
                className={`grid transition-[grid-template-rows] duration-[280ms] ease-(--ease-brand) ${
                  programmesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="pt-1.5 pb-2.5">
                    {tracks.map((t) => (
                      <li key={t.slug}>
                        <Link
                          href={`/tracks/${t.slug}`}
                          className="block border-l-2 border-text-2 py-[11px] pl-4 text-[15px] font-medium text-text-8 transition-colors hover:border-blue-6 hover:text-blue-6"
                          onClick={() => setMenuOpen(false)}
                        >
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>

            <li>
              <Link
                href="/articles"
                className="block w-full border-b border-text-1 py-3.5 text-left text-base font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                DILP Articles
              </Link>
            </li>
            <li>
              <Link
                href="/get-involved"
                className="block w-full border-b border-text-1 py-3.5 text-left text-base font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                Get Involved
              </Link>
            </li>
          </ul>

          <Button
            href="/get-involved"
            variant="blue"
            size="lg"
            className="my-5 mb-6 w-full"
            onClick={() => setMenuOpen(false)}
          >
            Get involved
          </Button>
        </div>
      </div>
    </header>
  );
}
