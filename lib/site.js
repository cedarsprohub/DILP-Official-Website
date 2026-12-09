/* =========================================================================
   Site-wide settings. One place for the things that change between cohorts
   or that several pages have to agree on.
   ========================================================================= */

import { tracks, WEEKS } from './tracks.js';

/* Applications are closed for the current cohort. The ticker, the header
   action and every status chip on the site are driven from here. */
export const APPLICATIONS_OPEN = false;

export const PARTNERSHIPS_EMAIL = 'partnerships@cedarsprohub.com';
export const CONTACT_EMAIL = 'hello@cedarsprohub.com';

/* -------------------------------------------------------------------------
   The Cedars social accounts, in the order the footer shows them. `icon`
   names a mark in components/SocialIcon.jsx. Dropping an account means
   deleting its line; adding one means adding its mark there too.
   ------------------------------------------------------------------------- */
export const SOCIALS = [
  { name: 'Facebook', icon: 'facebook', href: 'https://facebook.com/thisiscedars' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/88645801' },
  { name: 'X', icon: 'x', href: 'https://x.com/thisiscedars' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/thisiscedars/' },
  { name: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/@thisiscedars' },
];

/* -------------------------------------------------------------------------
   Paystack payment links. Paste the live payment-page URL between the
   quotes. A currency left blank renders as a disabled "link coming soon"
   button instead of a dead link, so the page is safe to ship before the
   link exists.
   ------------------------------------------------------------------------- */
export const PAYSTACK = {
  ngn: 'https://paystack.shop/pay/dilp-donation',
  usd: '',
};

/* How many tracks there are, in words, so the ticker, the Programmes
   dropdown and the footer cannot drift when a track is added. */
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

export const TRACK_COUNT = tracks.length;
export const numberWord = (n) => NUMBER_WORDS[n] || String(n);
export const TRACK_COUNT_WORD = numberWord(TRACK_COUNT);

export const pad = (n) => String(n).padStart(2, '0');

export const TICKER_ITEMS = [
  APPLICATIONS_OPEN ? 'COHORT 2 APPLICATIONS ARE OPEN' : 'APPLICATIONS ARE CURRENTLY CLOSED',
  `${WEEKS} WEEKS · BONNY ISLAND`,
  'NO COST TO SELECTED PARTICIPANTS',
  'MENTOR-LED · PROJECT-BASED',
  `${TRACK_COUNT_WORD.toUpperCase()} TRACKS TO CHOOSE FROM`,
  'DELIVERED BY CEDARS PRODUCTIVITY CENTRE',
];

/* ORG_NAME is the centre on its own; SITE_NAME is the suffix most pages
   carry. The articles hub is the one screen that names the centre without
   the programme in front of it. */
export const ORG_NAME = 'Cedars Productivity Centre';
export const SITE_NAME = `DILP | ${ORG_NAME}`;
export const SITE_URL = 'https://dilp.cedarsprohub.com';
