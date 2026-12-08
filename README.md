# DILP: Digital Innovation & Leadership Programme

The site for the DILP programme at Cedars Productivity Centre, built from
Figma (`Cedars Site 2.0`, node `2029:9915`, page "DILP LANDING / Redesign",
plus node `2012:9321` for the track screen).

Next.js App Router, plain JavaScript, Tailwind CSS v4. Every route is
prerendered as static HTML at build time; there is no server, no database
and no API route.

```
app/
  layout.js            ticker, header, footer, fonts, metadata
  globals.css          design tokens, breakpoints, the few rules no utility covers
  page.js              the landing page, 15 sections in the Figma order
  tracks/[slug]/       one page per track, from lib/tracks.js
  articles/            the hub, and [slug]/ for each written article
  get-involved/        partnerships, Give now, the donation enquiry
  privacy/, terms/     the two policies, from lib/legal/
components/            shared parts, then home/, track/, articles/, involved/, legal/
lib/
  site.js              settings every page agrees on
  tracks.js            all track content
  articles.js          article cards and the full articles
  home-cards.js        the landing page's card copy
  legal/               the privacy policy and terms of use
public/assets/img/     photos, exported from Figma and converted to WebP
public/assets/svg/     icons, dots, separators and card illustrations
content/curriculum.md  curriculum copy in Markdown, for review
```

```bash
npm install
npm run dev     # http://localhost:4323
npm run build   # prerenders every route
npm start
```

The parent folder has a `.claude/launch.json` entry named `dilp`, so Claude
Code can start the same server on its own.

## Settings that live in one place

`lib/site.js`:

- **`APPLICATIONS_OPEN`** is `false`. It drives the ticker, the header action
  and every status chip. Flip it when a cohort reopens.
- **`PAYSTACK`** holds the payment-page URL per currency. `ngn` is live; `usd`
  is empty, which renders as a disabled "USD link coming soon" button rather
  than a dead link, so the page is safe to ship before the link exists. Paste
  the URL in to turn it on.
- **`PARTNERSHIPS_EMAIL`** and **`CONTACT_EMAIL`** are the two addresses the
  site writes to.
- **`TRACK_COUNT`** is derived from `lib/tracks.js`, so the ticker, the
  Programmes dropdown and the footer cannot drift when a track is added.

**`WEEKS`** is in `lib/tracks.js` and flows into each track page's ticker,
hero meta, "How the 12 weeks run" heading, module week ranges and cross-links.

## Pages

**The landing page** is 15 sections: hero, promo cluster, track marquee,
tracks, what you leave with, why DILP, impact, the journey, opportunity,
voices, partner, FAQ, gallery and the closing band.

**Eight track pages**, all 12 weeks, all onsite in Bonny Island. Section
order: hero → *What you will learn* → *How the 12 weeks run* → curriculum →
capstone → *Who this is for* → tools → *The other seven tracks* → closing
band. Add a track to `lib/tracks.js` and its page, its slot in the dropdown
and its cross-links all appear.

**The articles hub** carries an "In focus" card and a filtered grid; the topic
chips and the search box filter client-side on topic, read time, title and
summary together. Three articles are written out in full. A card with
`published: false` renders desaturated and reads "Coming soon" rather than
linking nowhere.

**Get involved** has two routes that both reach
**partnerships@cedarsprohub.com**: the partnership buttons are direct
`mailto:` links, and the donation form composes an email from its fields.
Separately, **Give now** takes card payments through Paystack in Naira or
Dollars. Picking a suggested amount only rewrites the Paystack link; the
payment page takes the final figure. No card detail ever reaches this site.

## Addresses

The site used to be flat HTML files, so some `.html` addresses are linked and
indexed. Each one redirects permanently to its clean equivalent, in
`next.config.mjs`. Nothing shared before the rebuild lands on a 404.

## Interactions

| Element | Behaviour |
| --- | --- |
| Black announcement bar | Infinite left-scrolling marquee; pauses on hover/focus |
| Yellow track bar | Same marquee, reversed and faster |
| Yellow contribute ribbon | Same marquee, on Get involved |
| Header | Sticky, gains a shadow once you scroll |
| "Programmes" | Dropdown listing the eight tracks; click, hover, Esc and outside-click all close it |
| Hamburger (≤980px) | Full mobile menu, animates to an X |
| "Why choose DILP?", both FAQs, the curriculum | Accordions, one panel open at a time, animating on `grid-template-rows` so they open to whatever the copy needs |
| "In their own words" | Carousel: 2 cards on desktop, 1 on mobile; arrows, dots, keyboard arrows, touch swipe; arrows disable at the ends |
| Cohort One stats | Count up from zero when scrolled into view |
| Play button | Vimeo lightbox, autoplays (Esc / backdrop / × to close, body scroll locked, iframe torn down so playback stops) |
| Article contents | Highlights whichever section is on screen |
| Share links | Carry the headline from the server, gain the page's address on mount |
| Give now amounts | Rewrite the Paystack link, in kobo |
| Donation form | Composes a mailto, then confirms where it went |
| Buttons | Every filled button lightens its own fill on hover using `color-mix`, set once via `--btn-hover`. The white buttons can't get lighter, so they lift and pick up a shadow |
| Cards, tiles | Hover lifts, image zooms, arrow nudges, illustration shapes shift |
| Sections | Fade-and-rise on scroll, staggered across siblings in a row |
| Anchors | Smooth scroll that clears the sticky header |

All motion is disabled under `prefers-reduced-motion: reduce`.

Scroll reveal hides most of each page until an observer lifts it, so a
`<noscript>` block in `app/layout.js` forces it all visible for a reader with
scripts blocked.

## Responsive

The page is **full-bleed**: there is no max-width on `.shell`, so content
fills the viewport at every size and only the gutters hold it off the edge
(60px, rising to 76px above 1700px and 104px above 2100px, dropping to 40px
below 1360px and 20px below 760px).

The design's four breakpoints are named variants in `globals.css`: `w1360`,
`w1120`, `w980`, `w760`, plus `w981up` and `w1700up`. They exist because
Tailwind's own `max-[1360px]:` compiles to `(width < 1360px)`, one pixel
narrower than the `(max-width: 1360px)` the design is drawn to.

- **1360px**: gutters drop to 40px, hero headline and media shrink.
- **1120px**: two-column blocks stack; 3-up card grids go 2-up.
- **980px**: desktop nav swaps for the hamburger; hero stacks.
- **760px**: single column throughout, tighter type, 20px gutters.

Where a row stacks, the stacked children reset to `flex: 0 0 auto`; in a
column, `flex-basis` would otherwise size their *height*.

Every two-column block is `flex: <design width> 1 <design width>px`, so the
columns are pixel-exact at the 1440px design width and then share any extra
space in the design's own ratio. Photo crops that were absolutely positioned
at fixed offsets in Figma became `object-position` percentages computed from
those offsets.

## Where this departs from the static site it replaces

Each route was diffed against the old page's computed styles at 1700, 1440,
1200, 1120, 1000, 980, 800, 760 and 390px. These are the differences that
remain, all deliberate:

- **Arrow glyphs are about 2px wider.** U+2192 is absent from Nunito Sans. The
  old site fell through to Segoe UI; this one falls through to next/font's
  metric-matched fallback, which is what stops the layout shifting when the
  font swaps.
- **The marquee renders its track twice server-side** rather than cloning it
  in JavaScript, so the strip is full before any script runs.
- **Counters render their final value server-side**, then count up.
- **The footer year is computed.**
- Images stay plain `<img>` rather than `next/image`.

Two quirks of the old stylesheet are reproduced rather than corrected, each
with a comment in place saying so:

- The footer's location label ships at 13px/500, because
  `.footer__location span` outranked `.footer__label`.
- The donation form's contribution `<select>` ships plain white with no
  chevron, because its fill, border and chevron were written on
  `.enquiry__select` (0,1,0) while `.enquiry select` (0,1,1) set background,
  border and font just above. **Worth fixing deliberately** — a select with no
  affordance is hard to spot as one.

## Content provenance

**All track-page content except Cybersecurity's** is drafted to the shape of
the Cybersecurity screen, which is the only track screen pulled from Figma.
**Every track's curriculum modules are drafted**, Cybersecurity's included;
`content/curriculum.md` is the readable copy of the same text. None of it has
been checked against what is actually taught.

The Figma file has body text only for the *first* accordion item in each
group. The other "Why choose DILP?" panels and the FAQ answers were written
from facts already stated elsewhere in the design. Replace them with approved
copy before launch.

Every article is a write-up of a session that actually took place, with
photography from the session itself. House style: no em-dashes in copy.

## Images

Figma exports came down at up to 4096px (about 153 MB). They are resized to
the largest size the layout uses and saved as WebP. The originals are still in
Figma if a larger size is ever needed.

The circular avatars are cropped from `gallery-4.webp`, the full cohort group
photograph: ten different people, 160×160 each, framed on the face. No stock
portraits remain. If you replace the group photo, re-cut them at 160×160.

Graphic Design and AI & Automation reuse existing session photography as
stand-ins; swap in track-specific shots when you have them.

## Logo

`dilp-logo.png` is the supplied wordmark trimmed to its ink (217×93 →
186×68, transparent), used in the header and the footer. Sizing is by height
with `width: auto`, so swapping in an SVG later needs no CSS change.

The mark is amber, so on the white header it sits on a brand-blue plate that
lightens on hover. The dark footer already gives contrast, so the plate is
dropped there and the logo runs at 32px. If the file goes missing, `Logo.jsx`
swaps in a text wordmark rather than showing a broken image.

## Video

The lightbox plays Vimeo **1223765380** ("Directors Message"). The id lives in
one place and the player URL is built with the same parameters as the supplied
embed code, plus `autoplay=1&title=0&byline=0&portrait=0`. A bare id, a
`vimeo.com/123456789` URL and an unlisted `vimeo.com/123456789/abcdef` URL all
parse.

The iframe is created on open and removed on close, so the video stops when
the lightbox is dismissed. The frame is 4:3 to match the source, and the inner
box is capped by the viewport height as well as its 920px width, so a 4:3
player always fits on screen.

## Still to fill in

- **Links.** Swap in the real application form URL.
- **The USD Paystack link**, in `lib/site.js`.
- **Track quiz.** "Take the 2-minute quiz" jumps to the tracks section; point
  it at the quiz when it exists.
- **"See the curriculum"** replaced "Download the curriculum" because there is
  no PDF. Wire it back up when there is one.

Two inconsistencies the earlier build carried over from the design, the
duplicate "32 GRADUATED" tile and the 12-versus-fourteen weeks split, are both
resolved: the stats block holds four distinct figures and nothing on the site
says fourteen.
