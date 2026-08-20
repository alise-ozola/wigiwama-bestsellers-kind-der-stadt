# Wigiwama Design System

A working design system for **Wigiwama** — the leading premium kids' soft-furniture brand in Europe, founded 2016 in Riga, Latvia. Wigiwama makes beanbags, sofas, chairs, playsets and decor for children's rooms, photographed in interiors that read as adult-design-magazine first and kid-product second.

> Made for Kids · Designed for Homes

This folder is everything an agent or designer needs to produce on-brand Wigiwama artifacts: tokens, fonts, logos, real product photography, a UI kit recreating wigiwama.com, and slide layouts that mirror the brand book's three base layouts (full screen, split, rectangle).

---

## Sources

- `reference/Wigiwama-Brand-Identity.pdf` — the official 55-page brand guide by **asketic** (2024). All copy, color values, typography rules, and layout principles below are derived from it. Real Wigiwama product photography was extracted from this PDF into `assets/photos/`.
- Live storefront: **wigiwama.com** (referenced visually only; no scraping). The PDF includes high-fidelity mockups of the website and a mobile screen that we used as the source of truth for the UI kit.

---

## Index — what's in this folder

| Path | What it is |
| --- | --- |
| `README.md` | This document — brand context, content fundamentals, visual foundations, iconography. |
| `SKILL.md` | Agent-skill entry point. Read this first if you're invoking the skill. |
| `styles.css` | **Global CSS entry point — link this one file.** It `@import`s `colors_and_type.css`. |
| `colors_and_type.css` | All design tokens: color, type, spacing, radii, shadow, motion. Drop-in for any page. |
| `fonts/` | DM Sans (variable) — latin + latin-ext subsets. |
| `assets/logo/` | Custom wordmark (PNG, transparent + on-color versions) and favicon. |
| `assets/photos/` | 72 real Wigiwama product / lifestyle photographs (brand book + official hi-res sets). |
| `preview/` | One-off cards rendered in the Design System tab — colors, type, components, etc. |
| `ui_kits/website/` | Click-thru recreation of wigiwama.com. JSX components + an `index.html` host. |
| `slides/` | Eight 1280×720 sample slides in the brand's three base layouts. |

---

## CONTENT FUNDAMENTALS

Wigiwama's voice is **calm, warm, declarative, and grown-up**. The kids the products are for don't read the marketing — parents do. Copy aims at parents who care about the look of their home as much as they care about their children, so it never talks down, never uses kid-speak, and never leans on cute.

### Voice principles

1. **Subtle, not loud.** The brand book is explicit: "as our brand transitions to a more premium course, our communication becomes more subtle and clean." Headlines are short, statements rather than questions. No exclamation points except in genuine social-post excitement.
2. **Show, then say.** Photography carries the message. Copy is a caption, never a pitch. The PDF puts it directly: "we focus on captivating photography, limiting additional graphics overlays."
3. **Title case headlines, sentence case body.** Headlines like "Our Bestsellers", "Cozy Reading Corner", "Summer Reading Club". Body copy is sentence case with serial commas.
4. **British English.** "Favourite", "cozy"/"cosy" used interchangeably (the brand book shows both spellings), "colour" in body copy. Defer to British where you have a choice.
5. **"We", not "the brand".** First-person plural ("we are proud to supply…", "we use a single sans-serif typeface…"). Never "the company".
6. **"You" + "your kid(s)" / "the little ones".** When addressing the customer it's a warm direct "you". Children are referred to as "kids", "little ones", or "the little ones". Never "kiddos", never "children" (too formal), never "babies" (the products span infant–10ish).
7. **No emoji. Ever.** The brand language never uses them — not in headlines, not in body, not in product names. Reach for a real photograph instead.
8. **Numbers as numerals, prices as `€189`** (Euro symbol immediately before, no space, no decimals when the value is whole).

### Headline craft

Wigiwama headlines are **short multi-line declarations**, often two-to-four lines, broken on natural meaning rather than width. They read like premium-magazine spreads. Pull from the brand book:

> Made for Kids  
> Designed for Homes

> Handmade  
> with Love  
> and Care

> A Cosy Reading Corner  
> For the Little Ones

> Pick your favourite  
> Home Essentials

> Wigiwama  
> Summer  
> Reading Club

Note: the line break is part of the design. Set `display: block` per line and let line-height (110%) do the work — never `<br>` inside the same paragraph for production text.

### Body copy specimens

> "With over a decade of experience, we are proud to supply the largest retailers in Europe with products handmade with love and care in our factory in Latvia."

> "All our boxes are cardboard, painted with water-based paints, and fully recyclable. We are swatching plastic parcel strapping for recyclable paper tape."

> "Create a welcoming spot for children to curl up with their favourite books and inspire a lifelong love of reading."

Sentence count per block is short — two to four sentences max. One claim per sentence.

### Call-to-action vocabulary

Verbs are concrete and warm, never urgent. The brand book uses:

- `Shop Collection` · `Shop Bear Beanbags` · `Get Your Settee` · `Get Your Moon Chair`
- `Check Out Beanbag Chairs` · `Explore Our Bestsellers`
- `READ THE STORY` (uppercase, tracked — the "eyebrow" CTA pattern, used on rectangle-layout cards)
- `ADD TO CART — €189` (price echoed in the button, em-dash separator)
- `Pre-order Now`

Avoid: "Buy now", "Click here", "Learn more", "Sign up today!".

### Customer quotes

Product pages lean on real customer testimonials, attributed by first name + initial:

> "It's very qualitative and it is super kid friendly but designed to be a part of the house without disturbing the peaceful interior" — Amanda T.

> "Excellent quality, good service and fast delivery. Love it!!!" — Zane S.

Preserve the customer's voice including informal punctuation — don't sanitize.

---

## VISUAL FOUNDATIONS

### Overall vibe

Editorial. Wigiwama frames itself as an *interior brand that happens to make kid furniture* — and the visual language is calibrated for that. If you've designed for Aesop, COS, &Tradition, Hay or Søstrene Grene the register is similar: warm-neutral, photo-led, ample whitespace, single-color text, no decorative flourishes.

### Color

Six tokens, no more. The full palette lives in `colors_and_type.css`.

| Token | Value | Role |
| --- | --- | --- |
| `--wgw-paper` | `#F2F0EA` (Pantone 9100 C) | **Dominant background.** Every layout starts here. |
| `--wgw-white` | `#FFFFFF` | Product cutouts, bright cards, secondary backgrounds. |
| `--wgw-dark-gray` | `#2B2B2B` (Neutral Black C) | Primary ink. The brand calls this "dark gray or black"; default to it for text. |
| `--wgw-amber` | `#E78C00` (Pantone 144 C) | The single accent. Use sparingly — one or two elements per layout. |
| `--wgw-amber-deep` | `#942B0B` (Pantone 484 C) | Deep brick variant of amber, used for text/logo on light backgrounds when amber alone would be too vibrant. |
| `--wgw-mustard` | `#F7CB29` (Pantone 123 C) | Highlight on dark backgrounds only. |

**Rules — these come directly from the brand book:**

- White space is the design. Don't fill it.
- One color per text block. Never mix ink colors inside a single headline or paragraph.
- Text color is one of: dark gray/black, an accent color, or white-on-color. Nothing else.
- The amber accent appears on at most ~15–20% of any layout's pixel area. Often it's just a single button outline or a single product photo.

### Typography

**Single typeface: DM Sans.** A low-contrast geometric sans by Colophon Foundry (2019), chosen for its rounded corners and quiet legibility. Weights used in production:

- **Regular (400)** — everything by default: headlines, body, buttons, labels.
- **Medium (500)** — wordmark only, plus the very occasional emphasized button label.
- **Bold (700)** — kept in the system for emergencies only. The brand book explicitly says hierarchy comes from **size, not weight**.

Type scale is a **Major Third (1.25×)** ladder; the brand uses **2.44×** as the canonical headline-to-body ratio. `colors_and_type.css` exposes the whole ladder as `--wgw-fs-h1`…`--wgw-fs-h6`, plus `xs`/`sm`/`base`.

- Title line-height: **110%**.
- Body line-height: **130%**.
- Tracking: **0%** everywhere except the eyebrow `wgw-eyebrow` style (uppercase, +0.08em).
- Text-align: only **left** or **center**. Never right, never justified.

### Layout — the three base layouts

The whole brand book reduces to three layout primitives (pages 32–43). Reach for **full screen** first, **split** second, **rectangle** third.

1. **Full screen** — One photo bleeding to all four edges. Headline + tiny `wigiwama   3h` watermark (top-left, like a social-post handle) overlaid in white or a single accent color. Use for the strongest, most editorial moments.
2. **Split** — Two equal halves. One half is a photo, the other half a solid color block (paper, white, or one of the accents) carrying a headline + short body + CTA. Always one-color text on the solid side.
3. **Rectangle** — A floating slightly-rounded rectangle (corner radius `--wgw-radius-md`/`--wgw-radius-lg`) sitting on a paper background. Inside: either a photo, a colored block, or a stacked combo. The rectangle is the brand's "card" — it's what the website, emails and slides all use.

When in doubt, alignment is **center or left, never right or justified**, and rectangles have **slightly rounded corners**, not square, not pill.

### Photography — the brand's single biggest visual asset

- **Warm color temperature** (~5000–5500 K). Sets are styled in cream, beige, walnut, toffee, and soft greens; never cool grays.
- **No on-image graphics overlays.** Text overlays are okay (white or accent, single-color); icons / badges / decorative SVG on top of photos is not.
- **Plenty of headroom and negative space.** Even product cutouts leave 30–50% of the frame empty so they crop well into rectangles.
- **Real materials, real kids, real interiors.** No stock photography, no 3D renders, no studio-white cutouts unless it's a product card on the storefront.
- **Three reliable shot types** you can compose around: (1) **Product cutout** on the off-white seamless, (2) **Lifestyle interior** showing the product in-context with adult décor, (3) **Kid + product** portrait, three-quarter or overhead.
- Image cards (anywhere in a layout) take `--wgw-radius-md` (12px). Full-bleed photos take 0 radius.

### Backgrounds, texture, motifs

- Default background: **`--wgw-paper`** (#F2F0EA). Pure white is the second option, used on the e-commerce product grid and inside product cutouts.
- **No gradients.** Anywhere. Flat color only.
- **No repeating patterns / textures / illustrated motifs.** The texture in the brand is the boucle and corduroy of the products themselves, captured in photography. Don't add hand-drawn stars / clouds / squiggles / etc.
- **No drop shadows on type.** Ever.
- Cards: paper or white fill, **slight radius**, **no border by default**. A 1px hairline `--wgw-border` is acceptable if the card sits on the same color as itself.

### Hover & press states

- **Hover (anchors, photo cards):** fade to **62% opacity** over `--wgw-dur-base` (260ms). No color shift, no underline reveal, no scale.
- **Hover (filled buttons):** the fill color darkens by ~8% lightness, or the entire button drops to 92% opacity. Choose one and stick to it within a surface.
- **Hover (outline buttons):** fill in to solid `--wgw-dark-gray` with white text. Border stays.
- **Press:** no transform / no shadow shift — opacity drops to 85% only. Wigiwama doesn't bounce.

### Animation

- Calm. Easing is `cubic-bezier(0.22, 0.61, 0.36, 1)` (decelerate) — `--wgw-ease` in tokens.
- Durations: 160ms (micro), 260ms (default), 480ms (reveal / image fade-in).
- No spring physics, no bounces, no parallax, no scroll-driven scaling beyond a gentle 1.0 → 1.04 over 800ms on hero photos at most.
- Page transitions: cross-fade only.

### Borders, dividers, hairlines

- `--wgw-border` (#E4E0D6) — 1px hairline on `--wgw-paper`, used for table dividers and faint section separators.
- Outline buttons take a 1px `--wgw-border-strong` (#2B2B2B). The brand's most distinctive button is the "ADD TO CART — €189" outlined dark-gray rectangle with `--wgw-radius-sm` corners.

### Shadow / elevation

Mostly flat. Where elevation is needed (modal, cart drawer, floating product card on hover), use the tokens in `colors_and_type.css`. Shadows are warm-tinted (43,43,43 base) and **always soft** — high blur, low offset.

### Corner radii

- `--wgw-radius-xs` 4px — chips, inline tags.
- `--wgw-radius-sm` 8px — inputs, buttons.
- `--wgw-radius-md` 12px — product image cards, rectangle layouts.
- `--wgw-radius-lg` 20px — large hero rectangles.
- `--wgw-radius-pill` 999px — sparingly. The brand prefers rectangles.

The brand book is explicit: "let's keep the corners just slightly rounded to maintain a cozy and delicate feel." Don't go above 20px on anything bigger than a hero card.

### Transparency, blur, fixed elements

- **Sticky/fixed navigation** on the website: the top nav floats over content with a 92% paper background and no blur. (The website mockup in the brand book shows it as opaque paper.)
- **No backdrop-filter blur** anywhere by default — it competes with the photography.
- **Translucent overlays** on full-bleed photos for legibility: a 0–40% black gradient from the bottom of the image, **never on top** (Wigiwama overlays headlines on the photo's existing negative space, not on top of busy regions).

### Layout grid

- 12-column desktop grid, 32px gutter, `--wgw-content-max` 1440px.
- Page gutters: `max(24px, 5vw)`.
- Section vertical rhythm: 96–128px between major sections on desktop, 48–64px on mobile.

---

## ICONOGRAPHY

Wigiwama is **deliberately icon-light**. The brand book never specifies an icon system because the design rarely needs icons — photography and text carry the message. Where icons do appear, they're functional and unobtrusive.

### Where icons appear in the real product

- **Top-right of the website nav:** a 1.5px-stroke search magnifier and a 1.5px-stroke shopping bag. Both `currentColor` in dark gray.
- **Product rating:** filled five-star row in amber (`--wgw-amber`). The only fill-style icon in the system.
- **Browser/tab favicon:** the lowercase "w" mark — see `assets/logo/wigiwama-favicon.svg`.
- **Social media (Instagram / LinkedIn / Pinterest):** their native glyphs only, never restyled.
- **Email footer:** plain text, no icons.

### Icon system

We standardise on **[Lucide](https://lucide.dev)** (1.5px stroke, rounded line-caps, 24×24 viewport) loaded from CDN. It matches the brand's quiet stroke aesthetic and rounded geometry. Used icons in the UI kit:

- `search` — header search
- `shopping-bag` — header cart
- `menu` — mobile menu
- `x` — close drawers / modals
- `chevron-right` — accordions, "Highlights >" toggles
- `star` (filled, amber) — product ratings
- `instagram`, `pinterest`, `facebook` — social row in footer
- `arrow-right` — inline CTA hint after eyebrow links
- `heart` — wishlist (subtle, top-right of product card on hover)

> ⚠️ **Substitution flag.** The PDF doesn't document an official icon library. Lucide is a tasteful default but if Wigiwama has an internal SVG set, swap `<script src="lucide@latest">` for those assets and update this section.

### What NOT to do with icons

- No emoji, anywhere — see CONTENT FUNDAMENTALS.
- No multi-color icons.
- No filled icons except the rating star.
- No icon "feature cards" (three-column rows of an icon + headline + paragraph). The brand uses photography for those moments instead.
- No animated icons.

### Logo usage

The wordmark is a **bespoke, custom-drawn letterform set** — not a font, not DM Sans, not anything you can typeset. The signature detail is the lowercase "w", whose two valleys connect at the top into one rounded glyph. Always use the supplied PNGs:

- `assets/logo/wordmark-black.png` — transparent, dark ink (#2B2B2B)
- `assets/logo/wordmark-white.png` — transparent, white
- `assets/logo/wigiwama-on-paper.png` — solid-bg lockup on paper
- `assets/logo/wigiwama-on-amber.png` — solid-bg lockup on amber

Never re-render the wordmark in CSS, never substitute a font, never trace it as SVG paths. The transparent PNGs work in:

- **Black on light** — default storefront and printed materials
- **White on dark / on color** — full-bleed photo overlays, dark hero sections
- **Amber / Mustard / Amber-deep on paper** — campaign / seasonal usage, sparingly

Per the brand book: "we use our logo only in black, white or one of our punchy brand colors." Do not tint to gray, do not add a shadow, do not place on a busy photographic background without a solid letterbox or a flat-color area within the image.

---

## How to use this system

1. Drop `colors_and_type.css` into the `<head>` of any page — it self-loads DM Sans and applies sensible defaults to base elements.
2. Use the **`--wgw-*`** custom properties everywhere instead of literal colors / sizes.
3. Compose any layout from the three base layouts (full screen / split / rectangle).
4. Pull a photograph from `assets/photos/` before reaching for a flat color block.
5. Read `ui_kits/website/README.md` for the component vocabulary.
6. Don't invent. The brand book is short on purpose — if a question isn't answered here, the answer is "use less". Less color, less type weight, less ornamentation.
