# Tribe Anonymous / Rockword Project - AI Agent Instructions

## Project Overview
This is the **Rockword** brand website project - a spiritual/ministry-focused web presence inspired by poster designs (Days 19-21). The project is currently in early development stages with a comprehensive style guide defining the visual language.

## Core Design Philosophy
**Sacred-modern minimalism** with bold, centered compositions and symbol-led storytelling. Every page/section should:
- Use ONE central symbolic image (not multiple decorative elements)
- Employ giant headings as visual anchors
- Maintain generous whitespace (64-96px section padding minimum)
- Apply subtle texture + soft vignette overlays

## Color System & Theming
Use **ONE theme per page/section** - never mix themes:

### Purple Theme (Calm, sacred, reflective content)
- Primary: `#8956CB` (muted purple)
- Backgrounds: Lavender gradient (`#DCC7EE` → `#D2B8EA`)
- Use for: Devotionals, reflective content, calm sections

### Blue Theme (Teaching, resources, informational)
- Primary: `#4F95D0`
- Backgrounds: Sky gradient (`#DAEDF5` → `#B4DBEE`)
- Use for: Resources, teaching materials, general content

### Red Theme (Revival, urgency, events)
- Primary: `#DF1D2D` (warm red) + `#FC664F` (coral)
- Backgrounds: Fire gradient (coral to red)
- Use **sparingly** for high-impact hero sections or event CTAs

**Neutrals:**
- Text: `#141414` (ink)
- Backgrounds: `#FEFEFE` (white), `#F8FBFC` (cloud)

## Typography Rules
**Never use generic sans-serif** - stick to the brand stack:

- **All headings/display:** Montserrat (ExtraBold for hero, SemiBold+ for sections)
- **Body/UI text:** Inter (Regular/Medium)
- **Uppercase labels:** Montserrat Medium with `letter-spacing: 0.22em`

**Type scale from [rockword-style-guide.md](rockword-style-guide.md):**
- Hero: 64-96px desktop / 42-56px mobile
- H1: 44-56px / 32-40px
- H2: 32-40px / 26-32px
- Body: 16-18px / 16px

## Component Patterns

### Buttons
```css
border-radius: 14px; /* --rw-radius */
font-family: Montserrat;
letter-spacing: 0.02em;
box-shadow: 0 10px 24px rgba(0,0,0,.12);
```
Use theme colors for fills (purple/blue/red) + white text.

### Cards
Minimal borders, soft shadows, light backgrounds (`#F8FBFC` or white):
```css
border-radius: 18px;
box-shadow: 0 10px 24px rgba(0,0,0,.12);
background: #FEFEFE;
```

### Hero Sections
Centered composition with strict hierarchy:
1. Small crest/logo (top)
2. Uppercase label (small, wide-tracked)
3. Giant headline (Montserrat Black, 64-96px)
4. Central symbolic image with `drop-shadow(0 24px 42px rgba(0,0,0,.35))`
5. Minimal supporting copy

## Background Gradients
Always use **radial gradients** positioned at `50% 35%` (slightly above center):

**Purple:**
```css
background: radial-gradient(70% 70% at 50% 35%, #F8FBFC 0%, #DCC7EE 55%, #D2B8EA 100%);
```

**Blue:**
```css
background: radial-gradient(70% 70% at 50% 35%, #F8FBFC 0%, #DAEDF5 45%, #B4DBEE 100%);
```

**Red (use sparingly):**
```css
background: radial-gradient(70% 70% at 50% 35%, #FB9474 0%, #FC664F 45%, #DF1D2D 100%);
color: #FEFEFE; /* white text required */
```

## Key Files
- [rockword-style-guide.md](rockword-style-guide.md) - **SOURCE OF TRUTH** for all visual decisions. Reference sections 3-7 for colors, typography, components, and effects.

## Development Conventions
- **Center-aligned layouts** for campaign/landing pages (not left-aligned blog style)
- **One symbol per section** - avoid icon clutter or multiple decorative images
- **Giant headlines** should be readable watermarks, not just text
- **Accessibility:** Use `#141414` text on light backgrounds; white text only on red/coral backgrounds
- Keep button text short; use shadow for depth, not borders

## What NOT to Do
❌ Mix color themes in a single section
❌ Use small decorative icons scattered across pages (goes against "one symbol" principle)
❌ Apply dark mode or alternative themes (breaks the sacred-modern aesthetic)
❌ Use bold borders on buttons/cards (use shadows instead)
❌ Create busy layouts with multiple focal points
❌ Skip the texture/vignette overlays on hero backgrounds
