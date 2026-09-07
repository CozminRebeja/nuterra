# Design

Source of truth: the Figma file `TtBnuEuMjcFaJfOOmqUWLM`, node `1:2` ("Landing"), a 1440-wide desktop frame. This document records what was built from it and the decisions the file did not answer.

## Sections

Header (overlaid), hero, stats band, statement, Produse, Despre Noi, Galerie, Contacte, and a closing section that doubles as the footer.

## Tokens

Straight from the Figma, defined in `app/globals.css`:

| Token | Value | Used for |
| --- | --- | --- |
| `paper` | `#f0ede9` | page ground |
| `ink` | `#1f1915` | text on paper |
| `card` | `#fcfaf5` | product card base under the photo |
| `moss` | `#2b3615` | statement band, the CTA's icon disc |
| `bark` | `#202711` | stats band, certification marks, footer scrim |
| `muted` | `#5a5450` | contact detail lines |
| `veil` | `rgb(31 25 21 / 0.32)` | hero scrim |

White-on-dark body copy is `text-white/72`, the file's `rgba(255,255,255,0.72)`; on paper it is `text-ink/72`.

## Type

- **Bricolage Grotesque** — every display and heading. Hero and closing display 80px semibold at `-3.2px`; section headings 64px semibold at `-1.28px`; card, contact-role and stat-unit 40px medium. The wordmark is 32px semibold beside the leaf.
- **Inter** — all body copy: 20px for hero, stats and card bodies; 16px medium at 28px leading for contact and footer lines.

Bricolage has no Cyrillic, so Inter Tight (500/600) stays loaded behind it in `--font-display` and catches those glyphs in RU.

## Layout

The Figma is a fixed 1440 frame; the responsive behaviour below is ours.

- **Gutter** (`.gutter`): 96px at ≥1280, 48px at ≥768, 24px below. The file's value is 96px.
- **Section padding** (`.section-y`): 128px at ≥1280, 96px at ≥768, 80px below. The stats and statement bands are tighter (64px in the file).
- **Hero / closing section**: `100dvh`, floor 34rem. The Figma's fixed 900px was dropped so the viewport height governs.
- **Content column**: everything readable sits in `mx-auto w-full max-w-7xl`; backgrounds and photography stay full-bleed. At 1440 the gutter still decides the width (1248px, the file's value), so the cap only binds past ~1472.
- **Stats**: four equal columns with hairline dividers at `md`, two-up below.
- **Produse**: three equal cards, 600px tall, stepped down by 64px and 128px. Stack full width below `md`.
- **Despre Noi / Contacte**: image (or map) 891px fixed, text column takes the rest, capped at 456px / 325px. Stack below `lg`.
- **Galerie**: the file lays out three ragged columns of mixed-aspect tiles. Built as CSS `columns` so the rhythm falls out of the flow rather than from hand-assigning each photo to a column.

## Icons

The file uses Untitled UI (`phone-call-01`, `user-03`, `mail-01`, `globe-01`, `hash-01`, `marker-pin-01`). These are drawn with the already-installed `lucide-react` equivalents rather than committing six more SVGs; the glyphs match one-for-one at 16px.

## Photography

- **Hero** is not the Figma still. It runs `public/video/hero.mp4` — Pexels clip 9062577, aerial farmland, free for commercial use with no attribution required, re-encoded to 1600px / CRF 30 / no audio / faststart: 4.8MB. `hero-poster.webp` carries the first paint, any no-video case, and reduced motion.
- **Product, about and closing images** are the file's exports as WebP. The Figma export for the about photo, the flat-peach card and the closing photo comes back blank, so those three keep the stills exported in the previous pass.
- **Galerie** is the client's own photos from `~/Downloads` (`IMG_4864/4873/4874/4877/5241/5358/9684/9687/9689`), resized to 1400px and encoded at q80.

  All of them are portrait phone shots carrying EXIF orientation 6, and **WebP does not carry that tag** — `cwebp` silently writes the unrotated buffer. The rotation is baked into the pixels at conversion time. `sips -g orientation` does not report it; the tag was read out of the JPEG's APP1 segment directly.

  Next 16 caches optimised images under `.next/dev/cache/images` (not `.next/cache`). Clear that after re-exporting an image or the dev server keeps serving the old one.

## Certifications

ISO 22000, HACCP and EU Organic, drawn as CSS masks over `bg-bark` — the file tints all three to the same dark green rather than showing them in their brand colours.

## Motion

GSAP + ScrollTrigger, all of it in `components/motion.tsx`, attached by `data-anim` attributes.

Every animation is an enhancement over the authored CSS: each element's final state is what the markup renders, and GSAP only sets a "from" once it has taken over. Inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, so a reduced-motion visitor gets the static page with nothing registered; a separate `reduce` branch pauses the hero video on its poster.

- Hero: footage settles from 1.08, badge/headline/CTA rise, then the footage drifts at 12% of scroll speed.
- Stats count up from zero on enter (`100+` keeps its suffix).
- **Statement reveal** — the first paragraph is one `<span class="word">` per word, dimmed to 50% and scrubbed back to full white left-to-right across the section.
- Section headings, product cards, about paragraphs and gallery tiles rise on enter.
- Closing photo counter-drifts 10%; its wrapper is bled 8% past the top and bottom so the drift never uncovers an edge.

## Not in the Figma

- No navigation links. The header is the wordmark, the language control and the contact pill, exactly as the file has it.
- The file is Romanian only. RO/RU/EN was added on request; the file draws the control as a bare globe pill, so it is a native `<select>` laid transparently over that pill. RU and EN copy is translated, not from the file.
- Below `sm` the header pill drops its label and stands on the icon disc alone — the file has no mobile frame.
- Privacy and Terms link to `#`; there are no such pages yet.

## Placeholder copy, to replace

- **Contact names.** The file literally says "Administrator Nume" and "Director Executiv Nume".
- The file's admin address reads `administator@nuterra.com`; corrected to `administrator@nuterra.com`.
- The hero sub-line is English in the Romanian frame ("The company Nuterra Group is a group of companies…"); the Romanian was written to match.
- The statement's second paragraph carries a magenta `???` marker in the file — a note to the client, dropped here.
