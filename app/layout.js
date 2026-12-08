import { Plus_Jakarta_Sans, Nunito_Sans, Poppins } from 'next/font/google';
import './globals.css';
import Ticker from '@/components/Ticker';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnchorScroll from '@/components/AnchorScroll';
import { SITE_URL } from '@/lib/site';

/* The three families the design uses, self-hosted by next/font so there is
   no render-blocking request to Google and no layout shift when they land. */
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const nunito = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-nunito',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'DILP: Digital Innovation & Leadership Programme | Cedars Productivity Centre',
  description:
    'DILP is a 12-week practical training, mentorship and capstone programme in Bonny Island, delivered by Cedars Productivity Centre. Applications for Cohort 2 are closed. No cost to selected participants.',
  openGraph: {
    type: 'website',
    title: 'DILP: Developing digital skills, building responsible leaders',
    description:
      'Twelve weeks of practical training, mentorship and a capstone project. Applications for Cohort 2 are closed.',
    images: ['/assets/img/hero-media.webp'],
  },
};

export const viewport = {
  themeColor: '#0040a1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${nunito.variable} ${poppins.variable}`}>
      <head>
        {/* Scroll reveal lowers and hides most of each page until a client
            observer lifts it back. Without JavaScript nothing would ever lift
            it, so a reader with scripts blocked would see a largely empty
            page. This puts it all back. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          className="absolute top-[-60px] left-4 z-200 rounded-[var(--radius-pill)] bg-ink px-[18px] py-2.5 text-[13px] font-semibold text-white transition-[top] duration-200 ease-(--ease-brand) focus:top-3"
          href="#main"
        >
          Skip to content
        </a>

        <AnchorScroll />
        <Ticker />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
