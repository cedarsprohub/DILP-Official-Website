/* =========================================================================
   The track cards on the landing page.

   Each card reuses the track's own name, blurb and tag from tracks.js. What
   lives here is only what the landing page adds: a card-sized photograph
   (the track pages use a wider hero crop of the same shoot), the order the
   grid shows them in, and the one tag the landing page overrides.
   ========================================================================= */

import { tracks } from './tracks.js';

const CARDS = {
  cybersecurity: {
    image: 'track-cyber-card.webp',
    alt: 'A DILP participant working at a dual-monitor workstation.',
    tag: 'MOST APPLIED-TO TRACK',
  },
  'data-analytics': {
    image: 'track-data-card.webp',
    alt: 'DILP participants working with spreadsheets on the training room computers.',
  },
  'back-end-development': {
    image: 'track-backend-card.webp',
    alt: 'DILP participants working on their laptops at a shared desk.',
  },
  'product-design': {
    image: 'track-product-card.webp',
    alt: 'Two DILP participants working through a screen together.',
  },
  'front-end-development': {
    image: 'track-frontend-card.webp',
    alt: 'Two DILP participants writing code side by side on their laptops.',
  },
  'graphic-design': {
    image: 'track-graphic-card.webp',
    alt: 'A facilitator walking the class through a design portfolio on screen.',
  },
  'ai-and-automation': {
    image: 'track-ai-card.webp',
    alt: 'A DILP participant typing at her laptop during a class session.',
  },
  'social-media-marketing': {
    image: 'track-social-card.webp',
    alt: 'DILP participants setting up a camera to shoot content.',
  },
};

/* The grid reads most-applied-to first, then alternates discipline so no two
   neighbouring cards carry the same tag colour. */
const ORDER = [
  'cybersecurity',
  'data-analytics',
  'back-end-development',
  'product-design',
  'front-end-development',
  'graphic-design',
  'ai-and-automation',
  'social-media-marketing',
];

const bySlug = Object.fromEntries(tracks.map((t) => [t.slug, t]));

export const homeCards = ORDER.map((slug) => {
  const track = bySlug[slug];
  const card = CARDS[slug];
  if (!track || !card) throw new Error(`home-cards: no track or card for "${slug}"`);
  return {
    slug,
    name: track.name,
    blurb: track.cardBlurb,
    tag: card.tag || track.tag,
    tagClass: track.tagClass,
    image: card.image,
    alt: card.alt,
  };
});
