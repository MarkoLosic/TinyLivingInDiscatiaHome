---
name: Discatia
description: A field notebook from one 28 m² house between forest and river near Banja Luka.
colors:
  cream: "#fefae0"
  cream-2: "#f5efcf"
  paper: "#fffdf2"
  sage: "#a3b18a"
  sage-2: "#c4cdb0"
  moss: "#283618"
  moss-2: "#3f4b2f"
  ink-muted: "#586047"
  clay: "#bc6c25"
  clay-ink: "#8f4a12"
  wood: "#dda15e"
  error: "#9b2c1a"
  hairline: "rgb(40 54 24 / 0.16)"
  hairline-strong: "rgb(40 54 24 / 0.32)"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.6rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans Variable, Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  prose:
    fontFamily: "Public Sans Variable, Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.2vw, 1.15rem)"
    fontWeight: 400
    lineHeight: 1.72
  label:
    fontFamily: "Public Sans Variable, Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  base: "3px"
spacing:
  gutter: "clamp(16px, 4vw, 40px)"
  section: "clamp(80px, 10vw, 136px)"
  band: "clamp(64px, 8vw, 112px)"
  max: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.cream}"
    rounded: "{rounded.base}"
    padding: "14px 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.clay-ink}"
    textColor: "{colors.cream}"
  button-small:
    padding: "8px 18px"
    height: "44px"
  button-quiet:
    backgroundColor: "transparent"
    rounded: "{rounded.base}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.moss}"
    rounded: "{rounded.base}"
    padding: "8px 16px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.cream}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.moss}"
    rounded: "{rounded.base}"
    padding: "13px 16px"
    height: "52px"
  masthead:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.moss}"
    height: "72px"
  hero-slab:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.moss}"
    rounded: "{rounded.base}"
    padding: "clamp(28px, 4vw, 56px)"
    width: "min(640px, calc(100% - 2 * var(--gutter)))"
  footer:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.cream}"
  contact-aside:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.moss}"
    rounded: "{rounded.base}"
    padding: "clamp(24px, 3vw, 36px)"
---

# Design System: Discatia

## Overview

**Creative North Star: "The Measured Field Notebook"**

The site is measured the way the house is. Every page reads like a sheet from an architect's field notebook: cream paper, moss ink, and thin terracotta dimension lines with end ticks that carry real numbers. Photographs of the house in its landscape do the emotional work; the frame stays quiet, ruled and exact so the writing and photos come first.

Density is calm and generous. Sections breathe on an 80-136px rhythm, soft-green fields own whole bands rather than sitting in cards, and lists are ruled ledgers instead of card grids. Depth is almost entirely tonal: cream ground, sage bands, a deep moss footer that closes every page. Corners are barely softened (3px), like trimmed paper.

The system refuses the cream-card lifestyle-blog grid (hero, three equal post cards, newsletter box). Posts are a dated ledger; the house is a drawn floor plan; distances are drawn as dimension bars.

**Key Characteristics:**
- Cream paper ground, moss ink, terracotta reserved for links, rules and the plan's highlight.
- Architectural dimension lines as the signature section opener, always carrying a real measurement.
- Sage fields that own full-width bands; moss footer closes every page.
- Hairline-ruled ledgers and spec tables instead of card grids.
- Near-square 3px corners everywhere; flat surfaces with tonal depth.
- Slow, drawn-in motion (lines scale from their ends, the hero slab rises), fully disabled under reduced motion.

## Colors

A pinned three-colour brief (cream, sage, terracotta) grounded by a deep moss ink that doubles as the closing surface.

### Primary
- **Clay Terracotta** (clay): the drafting colour. Dimension lines and their end ticks, meta separators, prose list dashes, nav underlines, the floor plan's overhead outline, the footer mail rule. Never used for body text; it fails contrast at small sizes.
- **Fired Clay Ink** (clay-ink): terracotta darkened for text. Links, dimension labels, distance values, focus outlines, button hover fill.

### Secondary
- **Soft Field Sage** (sage): the field colour. Owns whole bands (house section, seasons), the hero slab, the contact aside, the active room on the plan, the mobile nav sheet, and text selection.
- **Pale Sage** (sage-2): secondary text and hover colour on the moss footer.

### Tertiary
- **Dry Wood** (wood): focus outline on the moss lightbox only, where clay-ink would not read.

### Neutral
- **Notebook Cream** (cream): page ground, masthead, and the text colour on moss surfaces.
- **Aged Cream** (cream-2): the form-success panel.
- **Drafting Paper** (paper): input fields and the floor-plan drawing sheet; a hair brighter than the ground.
- **Deep Moss** (moss): all primary text, primary buttons, active filter chips, the footer, the consent banner, the lightbox.
- **Moss Shadow** (moss-2): leads, excerpts and secondary body copy.
- **Lichen Grey** (ink-muted): dates, meta lines, captions, legends, optional-field notes.
- **Hairline / Hairline Strong** (moss at 16% / 32%): ledger and FAQ rules, spec-table rules, filter chip borders, input borders.
- **Rust Error** (error): invalid input borders and error text.

### Named Rules
**The Drafting Ink Rule.** Terracotta (clay) draws lines; only its darkened form (clay-ink) carries text. A link or label in raw clay is a contrast defect.

**The Field Owns the Band Rule.** Sage is applied to whole full-width bands or a single deliberate slab/aside, never to a grid of small cards.

**The Moss Closes Rule.** Every page ends on the deep moss footer; moss is the only dark surface besides the consent banner and lightbox.

## Typography

**Display Font:** Bricolage Grotesque Variable (with ui-sans-serif, system-ui)
**Body Font:** Public Sans Variable (with ui-sans-serif, system-ui)

**Character:** A rounded, boxy grotesque with tight negative tracking for headings, set against a plain civic sans for reading. Both are self-hosted via @fontsource and preloaded.

### Hierarchy
- **Display** (700, clamp(2.75rem, 7vw, 5.5rem), 0.98, -0.035em): page titles. Post titles and the hero H1 use the same family at clamp(2.4rem, 5.6vw, 4.4rem) / clamp(2.35rem, 5vw, 4.4rem), 1.02.
- **Headline** (650, clamp(1.75rem, 3vw, 2.6rem), 1.08): section titles. Feature and closing titles step up to 700 at about 3-3.4rem.
- **Title** (650, clamp(1.4rem, 2.2vw, 1.9rem)): ledger post titles, prose H2 (clamp(1.5rem, 2.4vw, 1.9rem)), related titles, FAQ summaries (600).
- **Body** (400, 1.0625rem, 1.65): interface copy. Leads run clamp(1.125rem, 1.6vw, 1.3rem) at 1.55 in moss-2, capped near 40ch.
- **Prose** (400, clamp(1.0625rem, 1.2vw, 1.15rem), 1.72): article text in a 68ch column.
- **Label** (500-600, 0.875rem, tabular numerals): meta lines, dimension labels, dates, distance values, legends.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. The wordmark is display 700 at 1.4rem with -0.03em tracking, preceded by the plan-drawn house mark.

### Named Rules
**The Byline Below Rule.** Meta lines (date, category, reading time) always sit below the heading they describe, joined by short terracotta rules instead of dots. Nothing small and uppercase sits above a heading: no eyebrows, no kickers.

**The Tabular Measure Rule.** Every number that measures something (dates, km, m², minutes) is set in tabular numerals.

## Layout

A single centred column of max 1240px plus a fluid gutter (clamp(16px, 4vw, 40px)). Sections are separated by a generous vertical rhythm (section: clamp(80px, 10vw, 136px)); sage bands pad internally at clamp(64px, 8vw, 112px). Reading pages narrow to 760px; article prose to 68ch.

Grids are asymmetric, never equal-thirds: feature post 7fr/5fr, house teaser 5fr/7fr, floor plan 7fr/4fr, contact 7fr/4fr, footer 5fr/3fr/4fr. The post list is a three-column ledger (date 170px, text, thumb 200px) collapsing to text + 112px thumb under 900px and 84px thumb (no excerpt) under 480px. The photo mosaic is a 4-column grid with a 2x2 lead tile, 2 columns on phones. The gallery is CSS columns (3 x 280px min).

**Hero.** Full-bleed photograph at 21:9 on desktop (capped to the viewport below the masthead), with a sage slab (max 640px) overlapping its lower-right edge so the house in the left third stays visible, and a dimension line under the slab at the slab's width reading the house's width. Below 700px the photo becomes 4:5 (max 70svh) and the slab overlaps the bottom edge by 72px: 21:9 at 390px would be only 167px tall, and readers are mostly on phones.

Breakpoints in use: 1400px (cover image gains radius), 900px (two-column grids stack), 860px (mobile nav, footer 2-col), 700px (hero 4:5, plan short labels, mosaic 2-col), 520px/480px (single-column footer, compact ledger and distances).

### Named Rules
**The Measured Opener Rule.** Every major section and page header opens with a dimension line carrying a real measurement: a count (4 zapisa, 15 fotografija), a length (8,0 m x 3,5 m), a distance range (0-25 km), an area (28 m²) or a reading time (2 min čitanja).

**The No Equal Thirds Rule.** Two-part layouts split asymmetrically (7/5, 5/7, 7/4); content collections are ledgers, mosaics or columns, not rows of equal cards.

## Elevation & Depth

Flat by default. Depth comes from tonal layering: cream ground, paper-white sheets (inputs, plan drawing), sage fields, moss closing surfaces, all separated by hairline moss rules. The masthead is solid cream with a hairline bottom border and no backdrop blur. Shadows exist only on the two things that genuinely float above content.

### Shadow Vocabulary
- **Slab lift** (`box-shadow: 0 24px 48px -28px rgb(40 54 24 / 0.45)`): the hero slab where it overlaps the photograph.
- **Banner float** (`box-shadow: 0 18px 40px -16px rgb(40 54 24 / 0.6)`): the fixed consent banner.
- **Focus halo** (`box-shadow: 0 0 0 3px rgb(188 108 37 / 0.22)`): focused inputs, alongside a clay-ink border.

### Named Rules
**The Rule-Not-Shadow Rule.** Separate content with 1px hairline moss rules, not shadows or cards. A new shadow needs a surface that physically overlaps another.

## Shapes

Near-square everywhere: one radius (3px) on buttons, chips, inputs, images, the slab, asides and panels. Lines are the main form language: 1px hairlines between ledger rows, 1px terracotta dimension lines with 16px end ticks, 1.5px button and input strokes, 7px moss walls and dashed outlines on the floor plan. List bullets in prose are 10px terracotta dashes; the FAQ toggle is two 16px clay-ink strokes forming a plus/minus. Icons are 24px-grid line drawings at 1.6 stroke with round caps.

## Components

### Buttons
Solid, confident, drafting-table plain.
- **Shape:** near-square (3px), 1.5px border matching the fill.
- **Primary:** moss fill, cream text, display face 600 at 1.0625rem, 14px 28px padding, 52px minimum height.
- **Hover / Focus:** fill and border shift to clay-ink over 200ms; focus is a 2px clay-ink outline at 3px offset.
- **Small:** 44px minimum height, 8px 18px, 0.95rem.
- **Quiet:** transparent with a currentColor border; used on moss (consent banner).
- **Arrow link:** the default call to action in text. Clay-ink, 600, with a line arrow that slides 4px right on hover; the strong variant uses the display face at 1.125rem with a 1px underline rule.

### Chips (category filters)
- **Style:** transparent, hairline-strong 1px border, 3px radius, 44px minimum height, 0.9375rem at 550.
- **State:** hover darkens the border to moss; the current filter fills moss with cream text.

### Cards / Containers
There are no repeated cards. Containers are: the sage hero slab, the sage contact aside, the paper floor-plan sheet (hairline border), and the cream-2 success panel, all at 3px. Post lists are hairline-ruled ledger rows whose whole row is clickable through the title link; thumbnails scale 1.04 on hover inside a clipped 3px frame.

### Inputs / Fields
- **Style:** paper fill, 1.5px hairline-strong border, 3px radius, 13px 16px padding, 52px minimum height (textarea 160px). Labels sit above at 600.
- **Focus:** border becomes clay-ink with a 3px translucent clay halo.
- **Error:** error-coloured border and message; block errors sit on an 8% error tint.

### Navigation
Solid cream sticky masthead, 72px tall, hairline bottom border, wordmark left and nav right. Links are moss 500 at 0.975rem; hover and the active page draw a 2px terracotta underline in from the left (320ms). Below 860px a "Meni" toggle opens a full-width sage sheet with display-face links at 1.5rem separated by hairlines; the active link is underlined in clay-ink.

### Dimension Line (signature)
A 1px terracotta rule with 16px end ticks and a centred clay-ink label (0.875rem, 500, tabular). On reveal, both half-lines draw outward from the label's sides over 1100ms and the label fades in after 500ms. On sage it switches to moss lines and labels. It also appears as the hero's width line, the distance bars on the surroundings list (bar length proportional to km, staggered 80ms), and the house mark's measured base.

### Floor Plan (signature)
An interactive SVG on a paper sheet: rooms in paper fill with 2px moss strokes and 7px moss walls, the outside terrace dashed, the overhead loft as a dotted clay outline. The active room fills sage; a ruled room list beside it mirrors the selection. Dimensions are drawn as clay dimension lines with clay-ink text. Below 700px, and in the compact teaser on sage, rooms switch to short names at larger sizes (labels 34-40px, dimensions 32-38px in SVG units) so they stay legible when the drawing is scaled down.

### Footer
Deep moss, cream text, three asymmetric columns (lead, links in the display face, contact with a clay-ruled mail link and social links), a fine-print row under a 16% cream rule.

## Do's and Don'ts

### Do:
- **Do** open every major section and page header with a dimension line that carries a real measurement (count, length, area, km, reading time).
- **Do** put meta lines (date, category, reading time) below the heading, separated by 14px terracotta rules.
- **Do** keep terracotta (clay) for lines and the plan highlight, and clay-ink for any terracotta-coloured text.
- **Do** let sage own whole bands or one deliberate slab/aside.
- **Do** end every page on the moss footer.
- **Do** use the 4:5 hero crop below 700px and 21:9 above it.
- **Do** switch the floor plan to short room names and larger text below 700px.
- **Do** keep one corner radius (3px) and separate content with hairline rules.
- **Do** honour reduced motion: all animation and transitions collapse to 1ms.

### Don't:
- **Don't** place eyebrows or kickers (small labels) above headings; metadata belongs in the byline below.
- **Don't** build rows of equal post cards, a newsletter box, or a hero-plus-three-cards grid.
- **Don't** put a decorative dimension line with no number on it; the label must measure something.
- **Don't** blur or tint the masthead; it is solid cream.
- **Don't** set text in raw clay (#bc6c25) on cream; use clay-ink.
- **Don't** add shadows to static content; only the overlapping hero slab and the floating consent banner are lifted.
- **Don't** add booking, rental or pricing calls to action.
