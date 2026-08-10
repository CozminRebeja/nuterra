# Design

Source of truth: the Figma file `TtBnuEuMjcFaJfOOmqUWLM`, node `1:2` ("Landing"), a 1440 × 4685 desktop frame. This document records what was built from it and the decisions the file did not answer.

## Tokens

Straight from the Figma, defined in `app/globals.css`:

| Token | Value | Used for |
| --- | --- | --- |
| `paper` | `#f0ede9` | page ground |
| `ink` | `#1f1915` | text on paper, statement section ground |
| `card` | `#fcfaf5` | product card base under the photo |
| `veil` | `rgb(31 25 21 / 0.32)` | hero scrim, the 64px square on each card |

## Type

- **Inter Tight Medium** — every heading: hero 96px, section 64px, card 40px, email 96px. Tracking is `-0.01em`, which is exactly the file's `-0.96px / -0.64px / -0.4px` at those sizes.
- **Inter** — body: hero eyebrow 24px medium, card body 20px regular / 28px leading, everything else 16px medium / 28px leading.
- **Bodoni Moda** — the `NuterraGroup` wordmark only, at 34.286px / 32px leading, "Nuterra" semibold + "Group" regular. The file specifies *Editor's Note*, which is licensed; Bodoni Moda is the closest obtainable match. Swap `--font-mark` if the real face is bought.

Fixed px tracking (`-0.4px`) is kept literal on the card text block and the 16px copy, because at those sizes it is not the same as `-0.01em`.

## Layout

The Figma is a fixed 1440 frame; the responsive behaviour below is ours.

- **Gutter** (`.gutter`): 96px at ≥1280, 48px at ≥768, 24px below. The file's value is 96px.
- **Section padding** (`.section-y`): 128px at ≥1280, 96px at ≥768, 80px below.
- **Hero / contact**: `100dvh`, floor 34rem. The Figma's fixed 900px was dropped so the viewport height actually governs.
- **Product row**: the three cards are *not* equal thirds. The file gives 437.33 / 389.33 / 389.33 across a 1248 row, so the grid is `md:grid-cols-[437fr_389fr_389fr]` with a 16px gap. Cards 2 and 3 are stepped down by 64px and 128px. Below `md` they stack full width.
- **Despre Noi**: image 891px fixed, text column takes the remaining 325px (capped at 456px). Stacks below `lg`.
- Card radius 16px, about-image radius 24px.
- **Content column**: everything readable sits in `mx-auto w-full max-w-7xl`; backgrounds and photography stay full-bleed. At 1440 the gutter still decides the width (1248px, the file's value), so the cap only binds past ~1472.

## Hero video

The hero is not the Figma still. It runs `public/video/hero.mp4` — Pexels clip 9062577, aerial farmland, free for commercial use with no attribution required. Downloaded at 1920/30fps/21MB and re-encoded to 1600px, CRF 30, no audio, faststart, `+movflags` for streaming: 4.8MB. `public/img/hero-poster.webp` is frame 4s and carries the first paint, any no-video case, and reduced motion. Autoplays muted, looped, inline; paused on the poster under `prefers-reduced-motion`.

## Photography

Five assets exported from the file and committed to `public/img` as WebP. The card and about images are placed with plain `object-cover`.

The contact image is the one place a still is not 1:1: the Figma export returned corrupt transform values for both (`h-[-6407411876.84%]`, `left-[532368514.55%]`), so its crop was matched by eye against the rendered frame and is set with a scale plus transform-origin on a wrapper. Re-export the node and replace those values if the exact crop matters. The hero's Figma still is gone entirely, replaced by the video.

The contact section's scrim is the file's radial gradient converted to CSS: `radial-gradient(201% 100% at 50% 100%, #1f1915 35%, rgb(31 25 21/0.32) 100%)`.

## Motion

GSAP + ScrollTrigger, all of it in `components/motion.tsx`, attached by `data-anim` attributes so the page itself stays a server component.

Every animation is an enhancement over the authored CSS: each element's final state is what the markup renders, and GSAP only sets a "from" once it has taken over. Inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, so a reduced-motion visitor gets the static page with nothing registered; a separate `reduce` branch pauses the hero video on its poster.

- **Statement reveal** — the requested one. The paragraph is rendered as one `<span class="word">` per word at full white; GSAP dims them to 50% and scrubs them back to 100% left-to-right across the section, `start: top 78%`, `end: bottom 55%`.
- Hero: the footage settles from a 1.08 scale, eyebrow and headline rise, then it drifts at 12% of scroll speed.
- Section headings and about paragraphs rise on enter; product cards rise with a 0.12s stagger.
- About image: slow scale-and-drift across its own scroll range. Contact photo: 10% counter-drift.

## Not in the Figma

- No navigation links. The header is the wordmark alone, exactly as the file has it.
- The file is Romanian only and has no language switcher. One was added on request: RO/RU/EN, in the footer's otherwise-empty right column (the file's node 1:3819). RU and EN copy is translated, not from the file. Inter and Inter Tight load the `cyrillic` subset for it; Bodoni Moda stays Latin-only since the wordmark never translates.
- `Nucă Pescianski`'s description is the designer's note to the client ("Soi ales deliberat. trimiteți-mi motivul, îl scriu corect."), transcribed verbatim. It is placeholder copy and should be replaced.
- The 64px `veil` square at the top of each card is in the file with no content in it.
