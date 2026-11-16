# DILP: Cedars Productivity Centre

Static build of the DILP landing page from Figma
(`Cedars Site 2.0`, node `2029:9915`, page "DILP LANDING / Redesign").

```
index.html         the landing page, 17 sections in the Figma order
tracks/*.html      one page per track (7), generated
articles/          DILP Wednesdays leadership hub + the written article
get-involved.html  partnerships and donations
styles.css         design tokens (from the Figma variable set) + all layout
script.js          marquees, nav, accordions, carousel, lightbox, reveal,
                   counters, article filtering, donation enquiry
assets/img/        photos, exported from Figma and converted to WebP
assets/svg/        icons, dots, separators and card illustrations
content/           curriculum copy in Markdown, for review
tools/             page generator (optional, the site serves as static files)
```

## Applications are closed

`APPLICATIONS_OPEN` in `tools/chrome.mjs` is `false`. That drives the ticker
and the header action on every generated page. The landing page states it in
its own markup: the ticker, the hero buttons, the Cohort 2 card and the closing
band. Flip the constant and update those five spots when a cohort reopens.

Nothing on the site invites an application now. Buttons that used to say
"Apply" point at the track pages or at Get Involved instead.

## Pages and the shared chrome

`tools/chrome.mjs` holds the ticker, header and footer used by every generated
page, so the navigation cannot drift between them. **`index.html` is not
generated**. It has the same chrome pasted in, so if you change `chrome.mjs`,
re-paste into `index.html` or regenerate it by hand.

```bash
node tools/build-site.mjs
```

### Leadership articles

`articles/index.html` is the hub; `articles/lead-before-you-have-a-title.html`
is the one article written out in full, both from the Figma designs. Topic
chips and the search box filter the grid client-side.

The design shows six article cards, but only one article exists. The other five
render as designed and are **not links**: they read "Coming soon" with a
desaturated photo, so the hub has no dead ends. Add a page, set
`published: true` on that entry in `tools/articles.data.mjs`, and the card
becomes a link.

### Get involved

Both enquiry routes go to **partnerships@cedarsprohub.com**: the "Start a
partnership enquiry" buttons are direct `mailto:` links, and the donation form
composes an email from the fields rather than posting anywhere. There is no
backend and no payment handling, which matches what the page says.

No build step and no dependencies. Open `index.html`, or serve the folder:

```bash
npx http-server . -p 4322 -c-1
```

The parent folder also has a `.claude/launch.json` entry named `dilp`, so
Claude Code can start the same server on port 4322 on its own.

## Interactions

| Element | Behaviour |
| --- | --- |
| Black announcement bar | Infinite left-scrolling marquee; pauses on hover/focus |
| Yellow track bar | Same marquee, reversed direction, faster |
| Header | Sticky, gains a shadow once you scroll |
| "Programmes" | Dropdown listing the seven tracks; click, hover, Esc and outside-click all close it |
| Hamburger (≤980px) | Full mobile menu, animates to an X |
| "Why choose DILP?" | Accordion, one panel open at a time, height animates |
| FAQ | Second, independent accordion with the same behaviour |
| "In their own words" | Carousel: 2 cards on desktop, 1 on mobile; arrows, dots, keyboard arrows, touch swipe; arrows disable at the ends |
| Cohort One stats | Count up from zero when scrolled into view |
| Play button | Opens the Vimeo lightbox and autoplays (Esc / backdrop / × to close, body scroll locked, iframe torn down so playback stops) |
| Buttons | Every filled button lightens its own fill on hover using `color-mix(in srgb, <fill> 82%, #fff)`, set once via `--btn-hover`, with a hex fallback for older engines. The two white buttons (outline, quiz) can't get lighter, so they lift and pick up a shadow instead |
| Cards, tiles | Hover lifts, image zooms, arrow nudges, illustration shapes shift |
| Sections | Fade-and-rise on scroll, staggered across siblings in a row |
| Anchors | Smooth scroll that clears the sticky header |

All motion is disabled under `prefers-reduced-motion: reduce`.

## Responsive

The page is **full-bleed**: there is no max-width on `.shell`, so content
fills the viewport at every size and only the gutters hold it off the edge
(60px, rising to 76px above 1700px and 104px above 2100px, dropping to 40px
below 1360px and 20px below 760px).

Every two-column block is `flex: <design width> 1 <design width>px`, so the
columns are pixel-exact at the 1440px design width and then share any extra
space in the design's own ratio. Photo crops that were absolutely positioned at
fixed offsets in Figma became `object-position` percentages computed from those
offsets (e.g. the video still's 834x470 at (-14,-67) inside 720x362 is
`12% 62%`), so they hold their framing at any width. Blocks that would grow
unreasonably tall on a 2560px display are capped: hero media 720px, video card
560px, wide gallery tile 620px.

Checked for horizontal overflow at 320, 360, 375, 414, 600, 768, 820, 900,
1024, 1085, 1200, 1440, 1920 and 2560px, none at any width. Breakpoints:

- **1360px**: gutters drop to 40px, hero headline and media shrink.
- **1120px**: promo cluster, "why", evidence, journey, FAQ and opportunity
  rows stack; the 3-up card grids go 2-up.
- **980px**: desktop nav swaps for the hamburger menu; hero stacks; the
  featured track card and the 2-up track grid go full width.
- **760px**: single column throughout, tighter type scale, 20px gutters,
  carousel shows one card with working arrows and dots.

Where a row stacks, the stacked children reset to `flex: 0 0 auto`; in a
column, `flex-basis` would otherwise size their *height*.

The "what you leave with" illustrations use a **container query** rather than a
breakpoint: the big `01`–`06` numeral is pinned at the designed `left: 272px`
while there's room and re-anchors to the right edge below 348px of card width,
so it never collides with the shapes at any layout.

Below 980px the promo cluster stacks with "Applications open" first, matching
the desktop left-to-right order.

## Track pages

Seven pages under `tracks/`, built from the Figma design
**"Track Page: Cybersecurity & Digital Safety"** (node `2012:9321`), which is
the only track screen that was pulled; the other four reuse its layout with
their own content, as agreed.

Section order, matching the design: hero → *What you will learn* (six cards) →
*How the N weeks run* (four phases) → **curriculum** → capstone band →
*Who this is for* → tools → *The other six tracks* → final CTA → footer.

Two sections are additions rather than transcriptions:

- **The curriculum** is what you asked for and has no counterpart in the design.
  It is an accordion of five modules, each with its week range and three
  outcomes, built from the tokens of the sections around it. The hero's second
  button links down to it.
- **The other six tracks** is a cross-link grid so each page leads to its
  siblings rather than dead-ending.

### Editing them

The pages are plain static HTML, so serving them needs no build. They are
generated so the seven stay identical in everything but content:

```bash
node tools/build-tracks.mjs
```

Content lives in `tools/tracks.data.mjs`; the markup lives in
`tools/build-tracks.mjs`. Edit the data, re-run, commit the output. Editing a
generated file by hand works too, but the next run overwrites it.

### How they are linked from the landing page

- Each track card's heading is a link that stretches over the whole card, so
  clicking anywhere on it opens that track. The **Apply now** button sits above
  the overlay and still goes to `#apply`.
- The featured card's **See what you'll learn** goes to the Cybersecurity page.
- The **Programmes** dropdown's seven items now go to the real pages, with each
  track's length beside it.
- The footer gained **All seven tracks** under PROGRAMME, matching the track
  design's footer.

### Deviations from the design, and why

- **Header.** The track design has a different nav (About Cedars · Our Work ·
  Programmes · Impact · Get Involved, plus a Login button). The site's existing
  header is reused instead, so the nav does not change between pages. Say the
  word and both can move to the track design's version.
- **"Download the curriculum"** became **"See the curriculum"**, linking to the
  new section. There is no PDF to download; wire the button back up when there
  is one.
- **"Who this is for"** has a `#f0f1f3` fill behind the two cards in the design,
  which would show as a grey stripe in the 24px gap. Rendered transparent.

## Programme length

**Every track runs 12 weeks.** This is set in one place, `WEEKS` in
`tools/tracks.data.mjs`, and flows into each track page's ticker, hero meta,
"How the 12 weeks run" heading, module week ranges and cross-links. The landing
page states it in its own markup (ticker, hero, FAQ, opportunity card, track
cards); those are hand-edited, so grep for `12 week` if the number ever changes.

## The course catalogue

Seven tracks, all 12 weeks, all onsite in Bonny Island:

| Track | Tag | Hero image |
| --- | --- | --- |
| Cybersecurity & Digital Safety | Most applied-to | `track-featured.webp` |
| Front-End Development | Core | `track-frontend-top.webp` |
| Back-End Development | Core | `track-backend-top.webp` |
| Product Design | Design | `track-design-top.webp` |
| Graphic Design | Design | `gallery-6.webp` *(stand-in)* |
| AI & Automation | Data | `gallery-1.webp` *(stand-in)* |
| Data Analytics | Data | `track-data-top.webp` |

Graphic Design and AI & Automation are reusing existing session photography as
stand-ins; swap in track-specific shots when you have them. Nothing on the site
marks which cohort a track came from.

## Headshots

The circular avatars, four in the hero's "200+" row, two on the testimonials
and five in the closing band, are cropped from `gallery-4.webp`, the full
cohort group photograph. Ten different people, 160×160 each, framed on the
face. No stock portraits remain on the site.

If you replace the group photo, re-cut them: the crop boxes are recorded in
this file's history, or pick fresh ones and export at 160×160.

## Logo

`assets/img/dilp-logo.png` is the supplied wordmark trimmed to its ink
(217x93 → **186x68**, transparent), used in both the header and the footer.
Sizing is by height with `width: auto`, so swapping in an SVG later needs no
CSS change, just the two `src`s.

The mark is amber, so on the white header it sits on a **brand-blue (#0040A1)
plate** (`.logo__plate`): padding `7px 12px`, radius `12px`, logo `30px` tall,
and the plate lightens to `--blue-5` on hover with the rest of the link. The
dark footer already gives contrast, so the plate background is removed there
and the logo runs at `32px`. If the file ever goes missing, `setUpLogos()` in
`script.js` swaps in a text wordmark rather than showing a broken image.

## Video

The lightbox plays Vimeo **1223765380** ("Directors Message"). The id lives in
one place, `data-vimeo` on `<div class="lightbox">`, and `vimeoEmbedUrl()` in
`script.js` builds the player URL with the same parameters as the supplied
embed code (`badge=0&autopause=0&player_id=0&app_id=58479`) plus
`autoplay=1&title=0&byline=0&portrait=0`. A bare id, a `vimeo.com/123456789`
URL, or an unlisted `vimeo.com/123456789/abcdef` URL all parse.

The iframe is created on open and removed on close, so the video stops when the
lightbox is dismissed. The frame is `4 / 3` to match the source (the supplied
embed uses `padding-top: 75%`), and `.lightbox__inner` is capped by the viewport
height as well as its 920px width so a 4:3 player always fits on screen.

## Other things to fill in

- **Links.** Every CTA points at the `#apply` section or
  `mailto:hello@cedarsprohub.com`. Swap in the real application form,
  partnership form and privacy/terms URLs.
- **Track quiz.** "Take the 2-minute quiz" currently jumps to the tracks
  section; point it at the quiz when it exists.

## Copy written to fill gaps in the design

**All track-page content except Cybersecurity's.** The Figma file was only read
for the Cybersecurity screen, so the outcomes, phase blurbs, capstone paragraph,
tools and the "good fit" line for the other six tracks are drafted to match its
shape. **Every track's curriculum modules are drafted**, including
Cybersecurity's; see `content/curriculum.md`, which is the readable copy of the
same text in `tools/tracks.data.mjs`. None of it has been checked against what
is actually taught.


The Figma file only has body text for the *first* accordion item in each group.
The other three "Why choose DILP?" panels and five FAQ answers were written from
facts already stated elsewhere in the design (12 weeks, Bonny Island, no cost,
capstone project, 97 applications → 44 admitted, the five-step journey). Replace
them with approved copy before launch.

The announcement ticker repeats three messages in Figma; three more were added
from on-page copy ("MENTOR-LED · PROJECT-BASED", "FIVE TRACKS TO CHOOSE FROM",
"DELIVERED BY CEDARS PRODUCTIVITY CENTRE") so the loop reads well at any width.

## Two inconsistencies carried over from the design

1. The stats block has **two "32 GRADUATED" tiles**: one in the 2×2 grid and
   one full-width below it. Built as designed; delete the second tile or give it
   its own metric.
2. The announcement bar says **12 WEEKS** while the hero and FAQ say **fourteen
   weeks**, and the track cards list both 12 and 14. Left as-is in each place.

## Images

Figma exports came down at up to 4096px (≈153 MB total). They are resized to the
largest size the layout uses and saved as WebP, 1.9 MB for the whole page. The
originals are still in Figma if a larger size is ever needed.
# DILP-Official-Website
# DILP-Official-Website
# DILP-Official-Website
# DILP-Official-Website
# DILP-Official-Website
