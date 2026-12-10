import Link from 'next/link';
import Logo from './Logo';
import SocialIcon from './SocialIcon';
import { CONTACT_EMAIL, TRACK_COUNT_WORD, SOCIALS } from '@/lib/site';

const COL_LINK =
  'text-[13px] font-medium text-dark-text transition-colors duration-[180ms] ease-(--ease-brand) hover:text-yellow-6';
const LABEL = 'text-[10px] font-semibold tracking-[1.2px] text-yellow-6';

export default function Footer() {
  return (
    <footer className="bg-ink text-dark-text">
      <div className="shell flex flex-col gap-10 pt-16 pb-9">
        {/* The narrow gap is what lets two link columns sit side by side. */}
        <div className="flex flex-wrap items-start justify-between gap-10 w760:gap-7">
          <div className="flex w-[280px] flex-col gap-3.5 w760:w-full">
            <Logo inFooter href={null} />
            <p className="max-w-[260px] text-xs leading-[21px] text-dark-muted">
              A community-focused talent development programme by Cedars Productivity Centre.
            </p>
          </div>

          <nav className="flex flex-col gap-3.5 w760:w-[calc(50%-14px)]" aria-label="Explore">
            <span className={LABEL}>EXPLORE</span>
            {/* Every footer link opens in a new tab. This one also leaves the
                DILP site for the centre's own website. */}
            <a href="https://www.cedarsprohub.com" target="_blank" rel="noopener noreferrer" className={COL_LINK}>About Cedars</a>
            <Link href="/#impact" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Our Work</Link>
            <Link href="/#tracks" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Programmes</Link>
          </nav>

          <nav className="flex flex-col gap-3.5 w760:w-[calc(50%-14px)]" aria-label="Programme">
            <span className={LABEL}>PROGRAMME</span>
            <Link href="/#impact" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Impact</Link>
            <Link href="/get-involved" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Get Involved</Link>
            <Link href="/#tracks" target="_blank" rel="noopener noreferrer" className={COL_LINK}>All {TRACK_COUNT_WORD} tracks</Link>
          </nav>

          <nav className="flex flex-col gap-3.5 w760:w-[calc(50%-14px)]" aria-label="Leadership">
            <span className={LABEL}>LEADERSHIP</span>
            <Link href="/articles" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Articles</Link>
            <Link href="/privacy" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Privacy Policy</Link>
            <Link href="/terms" target="_blank" rel="noopener noreferrer" className={COL_LINK}>Terms of Use</Link>
          </nav>

          <div className="flex w-[300px] flex-col gap-4 w760:w-full">
            <a className="group/mail flex items-center gap-2.5" href={`mailto:${CONTACT_EMAIL}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="size-5 transition-transform duration-200 ease-(--ease-brand) group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5"
                src="/assets/svg/footer-arrow.svg"
                alt=""
                aria-hidden="true"
              />
              <span className="font-display text-xl font-bold tracking-[-0.4px] break-words text-white">
                {CONTACT_EMAIL}
              </span>
            </a>

            <div className="flex flex-col gap-[5px]">
              {/* `.footer__location span` outranked `.footer__label` in the
                  stylesheet, so this label ships at 13px rather than the 10px
                  the other three use. Kept as it is on the live site. */}
              <span className="text-[13px] font-medium tracking-[1.2px] text-yellow-6">
                PROGRAMME LOCATION
              </span>
              <span className="text-[13px] font-medium text-dark-text">
                Bonny Island, Rivers State, Nigeria
              </span>
            </div>
          </div>
        </div>

        <div className="h-px bg-dark-rule" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-dark-muted">
            © {new Date().getFullYear()} Cedars Productivity Centre. All rights reserved.
          </p>
          <div className="flex gap-2.5">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                className="grid size-8 place-items-center rounded-[50%] bg-dark-chip text-dark-text transition-[background-color,color,transform] duration-200 ease-(--ease-brand) hover:-translate-y-[3px] hover:bg-yellow-6 hover:text-yellow-ink-strong"
              >
                <SocialIcon name={social.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
