---
name: "Lovely Golgappas — Design System"
description: "Warm, playful, and nostalgic Indian street-food catering design system for Lovely Golgappas in Los Angeles."
---

## Overview

Lovely Golgappas is a live Indian Pani Puri and Golgappa catering brand serving the Los Angeles area. The design system captures the joy, nostalgia, and sensory burst of authentic Indian street food: crisp puris, spiced potato-chickpea masala, and vibrant sweet, spicy, and tangy panis.

The visual direction pairs **Tactile & Playful** surfaces—generously rounded cards, soft warm cream grounds, and dark chocolate brown ink—with **High-Contrast Vibrant Accents** in warm orange, sunshine yellow, and fresh mint green. Every layout is built around phone-call conversions, appetizing close-up photography, and effortless readability across mobile, tablet, and desktop.

## Colors

The palette is anchored in warm cream (`#FFF8F6`) and deep chocolate brown (`#2E1509`) for effortless legibility, energized by warm vibrant orange, sunshine yellow, and fresh mint green inspired by tamarind, mango, and mint-coriander pani.

- **Primary (Tamarind & Spiced Orange):** Drives primary calls to action (`CALL TO BOOK`, `CALL NOW`) and key focal highlights.
- **Secondary (Fresh Mint):** Represents refreshing mint-coriander pani and balances warm tones with crisp contrast.
- **Tertiary (Sunshine Mango & Tamarind Gold):** Brings warmth and celebratory energy to highlights, badges, and flavour accents.
- **Surfaces & Ink:** Warm cream surfaces paired with rich dark chocolate brown ink (`#2E1509`) keep the page inviting and appetizing without harsh stark white or pure black.

```yaml
colors:
  brand-orange: "#F25C05"
  brand-yellow: "#FFC82C"
  brand-mint: "#2BB673"
  brand-cream: "#FFF8EE"
  brand-cocoa: "#2E1509"
  mint-tint: "#C1FFD4"
  yellow-tint: "#FFEFD2"
  orange-tint: "#FFEDE7"
  light:
    primary: "#A23A00"
    on-primary: "#FFFFFF"
    primary-container: "#CA4B00"
    on-primary-container: "#FFFBFF"
    secondary: "#006D40"
    on-secondary: "#FFFFFF"
    secondary-container: "#7AFBB1"
    on-secondary-container: "#00391F"
    tertiary: "#745800"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDF98"
    on-tertiary-container: "#251A00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#2E1509"
    surface: "#FFF8F6"
    surface-dim: "#FFD0BD"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EC"
    surface-container: "#FFE9E1"
    surface-container-high: "#FFE2D7"
    surface-container-highest: "#FFDBCD"
    on-surface: "#2E1509"
    surface-variant: "#FFDBCE"
    on-surface-variant: "#5A4137"
    outline: "#8E7165"
    outline-variant: "#E3BFB2"
    inverse-surface: "#47291B"
    inverse-on-surface: "#FFEDE7"
    inverse-primary: "#FFB598"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Boogaloo** brings joyful, approachable street-food personality to display headlines and section titles. **Capriola** provides a friendly, rounded sans-serif voice for body copy, flavour descriptions, and navigation, ensuring crisp legibility on mobile and desktop. **Source Code Pro** is reserved for tabular phone numbers or structured step indices if needed.

```yaml
typography:
  display-lg:
    fontFamily: "Boogaloo"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Boogaloo"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Boogaloo"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Boogaloo"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Boogaloo"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Boogaloo"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Boogaloo"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Capriola"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Capriola"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Capriola"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Capriola"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Capriola"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Capriola"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

The website uses a **Fluid Responsive Grid** on mobile and tablet viewports and a **Centered Max-Width Container** (`max-w-6xl`, 1152px–1200px) on desktop. A strict `8px` spacing scale (with `4px` half-steps) keeps card padding, section rhythm, and gutters aligned.

- **Mobile (< 640px):** Single-column stacked layout with `16px`–`20px` page margins and `48px` section rhythm.
- **Tablet (640px–1023px):** 2-column grids for flavour cards and celebration cards, with `24px` page margins.
- **Desktop (>= 1024px):** 12-column grid for asymmetrical hero and story splits, 3-column flavour and booking grids, and generous `64px`–`80px` vertical section breathing room.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering** and **Warm Ambient Shadows** rather than harsh dark drop shadows or heavy borders.

- Primary surfaces sit on `#FFF8F6`, while elevated cards step to `#FFFFFF` (`surface-container-lowest`) or warm `#FFF1EC` (`surface-container-low`) with soft `1px` warm outlines (`outline-variant`).
- Interactive CTAs and featured flavour cards use soft, warm-tinted ambient shadows (`rgba(46, 21, 9, 0.08)` to `rgba(162, 58, 0, 0.16)`) that lift gently on hover.

## Shapes

Generous, organic curves echo the round shape of a crisp golgappa puri. Cards use `24px` (`rounded-xl`) or `32px` (`rounded-2xl`) corners, buttons and badges use full pill radii (`9999px`), and nested inner images step down by the container padding (`16px` / `rounded-lg`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  "2xl": 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels crisp, bouncy, and joyful—like the crunch of a fresh puri—while staying smooth and respectful of `prefers-reduced-motion`. Interactive buttons scale subtly on hover/press (`transform`), and decorative floating puri illustrations drift gently using GPU-composited `transform` only.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  floating-puri:
    duration: 4500ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

- **Tone:** Warm, joyful, nostalgic, and welcoming—like an enthusiastic host inviting you over for fresh homemade pani puri. Avoid corporate catering jargon ("elevate", "bespoke", "seamless").
- **Capitalisation:** Title Case for headlines, section titles, and celebration categories; Sentence case for story copy and descriptions; ALL CAPS for flavour names (`MEETHA`, `TEEKHA`, `KHATTA`) and primary phone CTAs (`CALL TO BOOK`, `CALL NOW`).
- **Primary Action:** Every conversion point directs visitors to call by phone (`tel:+10000000000`), clearly stating weekend & holiday availability and Los Angeles service area (up to 100 miles).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
