# Calcura marketing artwork

The home page and link previews use two Calcura originals. They are separate
marketing copies so an update of the student app cannot break the page.

| File | Verbatim source in Calcura-Site at f4cc93d |
|---|---|
| `practice-room.webp` | `public/app/assets/welcome-landscape-CHntBrCM.webp` |
| `brush.webp` | `public/app/assets/welcome-brush-wordmark-BD6OSsFc.webp` |

The original `welcome-brush-corner.webp` is retained as a reference. It came
from `assets/welcome/welcome-brush-corner.webp` in Calcura at
`121b5e2585803465b31c523e6911dea82c462afb` and was identified as supplied
generated paint. All logos retain the original Calcura integral.

## Guided example

The five pictures under `public/practice/` are Day mode browser screenshots
of one Intermediate session in the bundled Calcura 1.0.128 web app. The
local capture used synthetic account data, mocked requests and a fixed seed
(Mulberry32, 2). No student information is present. The app subtree was
`71317a26f6f4de11b54243f2d3bb665a112f6449`.

Capture each filled step before submitting, at 390 × 780 CSS pixels and
device scale 2, with the numeric keyboard open and the blinking caret hidden.
The exercise integrates 2 cos(5t) with respect to t. It sets u = 5t, finds
du = 5 dt, rewrites the integral, integrates with respect to u, and substitutes
back to give (2/5) sin(5t) + C. Encode at 780 × 1560 in WebP with quality 91,
smart subsampling and effort 6. Keep the descriptions in
`src/pages/home/Previews.jsx` in sync when replacing the example.

The four product tour illustrations are the site's existing HTML and SVG
examples. Progress is a labelled synthetic sample.

## Classroom screenshots

The dashboard pictures show the real Teacher Free workspace at
`Kajin-0/Calcura-Classroom` revision `5994919aea36e61728a4870bd71b0116d7333805`.
The local production build used an intercepted synthetic session, two sample
classes, two published assignments and two drafts. No live account or student
data was used. Capture `/app` after fonts load in Chromium with reduced motion,
en-US, UTC and a fixed clock on 12 December 2026. Desktop is 1200 × 810 at 1×
and phone is 390 × 740 at 2×. Encode both screenshots as lossless WebP. Keep
the full desktop PNG for the zoom link and rerender the Classroom sharing
card from `brand/og-card.html?card=classroom` at 1200 × 630.
