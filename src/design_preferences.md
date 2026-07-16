# Design System

## Creative Concept
RADIANTGLOW is a boutique beauty salon and spa reimagined as a quietly luxe print catalog — an unhurried showroom where blush light, warm greige space, and a single stroke of gold guide the eye from ritual to ritual. The site breathes on a slow inhale-exhale rhythm: full-bleed atmospheric photography alternates with contained, centered editorial bands, punctuated occasionally by an ink-dark spread that lets the gold accent glow. Its signature move is a single italicized accent word carried inside every large light-serif headline (e.g. "The Art of the *Glow*"), tying every page together with the same graceful, tailor-of-beauty voice.

## Color Palette
- `--porcelain: hsl(36 30% 97%)` — primary page ground, warm off-white
- `--greige: hsl(30 12% 90%)` — soft warm neutral field for cards, tinted bands
- `--sand: hsl(32 22% 84%)` — deeper warm ground for split panels, product backdrops
- `--blush: hsl(12 32% 90%)` — muted rose surface for CTA bands and rewards moments
- `--ink: hsl(25 15% 14%)` — near-black warm text, primary type
- `--taupe: hsl(28 8% 42%)` — secondary copy, captions, thin dividers
- `--hairline: hsl(30 10% 78%)` — 1px rule and divider color
- `--obsidian: hsl(25 14% 10%)` — dark-mode section ground
- `--cream: hsl(38 28% 90%)` — warm cream type on obsidian
- `--gold: hsl(38 48% 52%)` — THE signature accent (buttons, active states, small flourishes)
- `--oxblood: hsl(0 32% 22%)` — deep utility color for top promo bar only
- `--success: hsl(140 24% 38%)`, `--error: hsl(4 58% 44%)`

**Per-section rule:** no section uses more than 3 palette tokens plus the gold accent. Gold appears in <=10% of visual real estate — never as background, only as button fill, active nav underline, form focus ring, hairline flourish, and the occasional seal.

## Typography
Display: **"Editorial Serif" (Cormorant Garamond / GT Super Display feel)** — light weight, high contrast.
Sans: **"Neutral Grotesque" (Söhne / Inter Tight feel)** — normal weight, plain.
No mono (would clash with the catalog register).

- **H1 Display** — Editorial Serif, `clamp(2.75rem, 6.4vw, 6.5rem)`, weight 300, tracking -0.01em, line-height 1.02
- **H2 Section** — Editorial Serif, `clamp(2rem, 4.4vw, 4.25rem)`, weight 300, tracking -0.005em, line-height 1.08
- **H3 Sub** — Editorial Serif, `clamp(1.5rem, 2.4vw, 2.25rem)`, weight 300, tracking 0, line-height 1.15
- **H4 Card Title** — Editorial Serif, `clamp(1.25rem, 1.6vw, 1.625rem)`, weight 400, tracking 0, line-height 1.25
- **Eyebrow Small-Caps** — Neutral Grotesque, `clamp(0.6875rem, 0.75vw, 0.8125rem)`, weight 500, tracking 0.22em, line-height 1.4, uppercase
- **Body Large** — Neutral Grotesque, `clamp(1.0625rem, 1.15vw, 1.1875rem)`, weight 400, tracking 0, line-height 1.65
- **Body** — Neutral Grotesque, `clamp(1rem, 1vw, 1.0625rem)`, weight 400, tracking 0, line-height 1.6
- **Caption** — Neutral Grotesque, `clamp(0.875rem, 0.9vw, 0.9375rem)`, weight 400, tracking 0.01em, line-height 1.5
- **Button Label** — Neutral Grotesque, 0.875rem, weight 500, tracking 0.14em, uppercase

**Rule:** headlines are ALWAYS the serif at light weight; never bold the serif and never promote the sans into a heading role. Scale contrast between H1/H2 and body is deliberately dramatic (5-6×) so hierarchy comes from size and typeface, not weight or color.

## Layout & Spacing
- **Grid:** 12-column, 24px gutter, `max-width: 1360px`, side padding `clamp(1.5rem, 5vw, 4rem)`. Full-bleed image bands ignore max-width and run edge-to-edge.
- **Grid principle:** primarily symmetric or centered for editorial moments (hero, testimonials, CTA, gallery mosaic anchors); left-aligned for functional lists (service menu, team roster). Split panels use a clean 6/6 or 5/7. Asymmetry appears only where content earns it.
- **Vertical rhythm:** contained content bands `py-24 md:py-36`; editorial hero/split-panel bands `py-0` with imagery carrying the height (min-h 78vh hero, 68vh splits); trust strips `py-16 md:py-20`; CTA bands `py-28 md:py-40`.
- **Section transitions:** predominantly porcelain-to-greige-to-porcelain with occasional obsidian punctuation bands (Signature Experience, Consultation Path, Stay Radiant). Transitions are hard color meets — no gradients, no waves. Thin hairline rules (`1px solid --hairline`) appear inside contained bands, never between sections.

## Components
- **Editorial Product Card** — square-cornered (0px radius), no border, sits on a solid `--greige` or `--sand` field, `p-8`, image centered above; below: eyebrow small-caps, serif H4 title, single underlined text CTA. Hover: image scales `1.03` inside its crop over 500ms `cubic-bezier(0.22,1,0.36,1)`; text CTA underline draws left→right over 300ms.
- **Lifestyle Split Panel** — no card container; two 50/50 image+content halves with `min-h-[68vh]`. Content half has `px-12 md:px-20 py-16`, serif H2, sans body, underlined text CTA.
- **Primary Button** — `--gold` fill, `--porcelain` label text, 0px radius, `px-8 py-4`, button-label typography. Hover: background darkens to `hsl(38 48% 46%)` over 250ms; letter-spacing widens 0.02em. Focus: 2px `--ink` outline offset 3px.
- **Secondary Button** — outlined, 1px `--ink` border on porcelain (or 1px `--cream` on obsidian), transparent fill, same padding as primary. Hover: fill transitions to `--ink` / text to `--porcelain` over 300ms.
- **Text CTA (Tertiary)** — button-label typography, 1px underline offset 4px in `--taupe`; hover: underline color shifts to `--gold` and offset extends to 6px over 250ms. This is the site's most-used action.
- **Input (light)** — no box, just a 1px bottom border `--hairline`, label above in eyebrow style, sans body input text, `py-3`. Focus: bottom border transitions to 1px `--gold` over 200ms; a 1px `--gold` underline caret animates in from left. Error: `--error` label + border, error message below.
- **Input (dark)** — same treatment on `--obsidian`, bottom border `hsl(30 10% 40%)`, focus goes to `--gold`.
- **Badge/Tag** — small-caps eyebrow inside a 1px `--hairline` box, `px-3 py-1`, 0px radius, used for category filters only.
- **Divider** — hairline 1px `--hairline`, sometimes centered under an eyebrow at 40px width in `--gold` for editorial flourish.
- **Accordion** — full-width row, `py-6`, hairline divider between rows; serif H4 title left, thin plus/minus icon right that rotates 90° over 250ms. Content reveals via height auto animate over 400ms `[0.22,1,0.36,1]`.

## Decorative Motifs
Two motifs, used with restraint:
1. **Gold hairline flourish** — a 40px horizontal 1px `--gold` line that appears beneath eyebrow small-caps in feature moments (hero, CTAs, section titles). It is the accent's most frequent home. Also used as an angled underline draw on hovered text CTAs.
2. **Circular rotating-text seal** — a single small (96px) circular motif with the words RADIANTGLOW followed by SINCE THE FIRST APPOINTMENT rotating slowly (60s per revolution, respects reduced-motion by stopping), stroked in 1px `--gold` around empty center or a tiny star glyph. Appears in exactly TWO places sitewide: the Signature Experience flat-lay corner and the Consultation Path final step. Never sprinkled.

No fake section indices, no oversized background numerals, no coordinate marks, no invented archival tags.

## Imagery & Icons
- **Photography:** warm-lit, low-contrast, seasonal blush/taupe/gold palette. Two registers: (a) lifestyle — clients mid-ritual, hands in hair, robed figure in soft window light, always slightly out-of-focus in one direction, never posed to camera; (b) flat-lay — folded towels, gold-labeled amber bottles, ceramic dishes with cream, dried florals — arranged on `--sand` or `--greige` surfaces from directly above.
- **Color grading:** unified warm cast (temp +200), muted saturation (-15%), lifted shadows. No cool tones, no black clipping.
- **Crop:** portraits favor tall 4:5, lifestyle favors wide 3:2, flat-lays are square 1:1 or 4:5. Faces often cropped just above/below eyeline for editorial mystery.
- **Icons:** 1px stroke, 24px, rounded caps, minimal set — used only for trust strip line icons (attentive care, premium products, customized consultation, cruelty-free) and the header booking icon if needed. No filled icons.
- **Duotone:** not used — imagery remains natural warm color.

## Motion & Animation
Philosophy: motion is the turn of a well-made catalog page — soft, unhurried, and always in service of legibility. Implemented with **GSAP + ScrollTrigger** for scroll-driven behavior and **Framer Motion** for component/state motion. Matched easing `cubic-bezier(0.22, 1, 0.36, 1)`; base duration 600-800ms. `prefers-reduced-motion` respected via GSAP `matchMedia` and Framer's reduced-motion API — reveals become instant, seal stops rotating, parallax disabled, hover-scales remain (small enough to be safe).

Specific behaviors:
1. **Section reveal** — on ScrollTrigger enter (top 80%), a stagger of: eyebrow (opacity 0→1, y +12→0, 500ms), headline (opacity 0→1, y +20→0, 800ms, 100ms delay), body/CTA (opacity 0→1, y +12→0, 600ms, 200ms delay). Total < 1s.
2. **Hero type-stack entrance (Framer Motion)** — on mount, kicker → headline → subhead → CTA reveal with the same stagger, 120ms interval, headline serif has a subtle 1.02→1 scale over 900ms.
3. **Full-bleed imagery parallax** — hero and split-panel images scroll at 0.85× viewport speed via ScrollTrigger scrub; disabled under reduced-motion.
4. **Horizontal card row** — trackpad/touch scroll native; on desktop, arrow buttons trigger `scrollTo` with 600ms `[0.22,1,0.36,1]` glide.
5. **Card hover** — image scales `1.03` inside its fixed crop over 500ms; underlined CTA underline draws left→right in `--gold` over 300ms; both revert on leave.
6. **Mega-menu (Framer Motion)** — panel opacity 0→1 + y -8→0 over 350ms `[0.22,1,0.36,1]`; text link columns stagger 40ms; image cards cross-fade over 400ms. Esc closes, focus returns to trigger.
7. **Mobile drawer** — slides in from right 400ms, backdrop opacity 0→0.6 over 300ms; body scroll locked.
8. **Circular seal rotation** — CSS `@keyframes rotate` 60s linear infinite; paused under reduced-motion.