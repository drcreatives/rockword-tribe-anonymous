# Rockword Posters → Website Style Guide (v1)

This guide is extracted from the Rockword poster designs provided (Days 19–21). It translates the **colors, typography, and visual language** into a reusable web style system.

---

## 1) Brand feel (what the posters communicate)

**Keywords**
- Bold, minimal, sacred-modern
- Centered composition, strong hierarchy
- Soft textures + gentle vignettes
- Symbol-led storytelling (one central object)

**Core pattern**
1. Small crest/logo at the top
2. Small uppercase label (tracked)
3. Giant headline (“DAY XX”)
4. Central symbolic image with a soft shadow

---

## 2) Typography

**Decision**
- **Headings / Display:** Montserrat  
- **Body / UI text:** Inter

### 2.1 Font stack
```css
:root{
  --rw-font-heading: "Montserrat", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  --rw-font-body: "Inter", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
}
```

### 2.2 Type usage rules
- **Display/Hero headings:** Montserrat **ExtraBold / Black**
- **Section headings:** Montserrat **SemiBold / Bold**
- **Body text:** Inter **Regular / Medium**
- **Uppercase labels:** Montserrat Medium with **wide tracking** (`0.18em–0.28em`)

### 2.3 Suggested type scale
| Token | Desktop | Mobile | Use |
|---|---:|---:|---|
| `--rw-hero` | 64–96px | 42–56px | Hero “DAY XX”-style |
| `--rw-h1` | 44–56px | 32–40px | Page title |
| `--rw-h2` | 32–40px | 26–32px | Section heading |
| `--rw-h3` | 24–28px | 20–24px | Subheading |
| `--rw-body` | 16–18px | 16px | Main copy |
| `--rw-small` | 12–14px | 12–14px | Labels/meta |

---

## 3) Color system

> Palette is derived from the posters. Use these as web tokens.  
> Choose **one theme** per page/section (Purple, Blue, or Red), with neutrals as the base.

### 3.1 Core neutrals
- **Ink (text):** `#141414`
- **White:** `#FEFEFE`
- **Cloud:** `#F8FBFC`

### 3.2 Theme: Lavender / Purple (Day 20 vibe)
- **Lavender base 1:** `#DCC7EE`
- **Lavender base 2:** `#D2B8EA`
- **Muted purple accent:** `#8956CB`
- **Dusty lavender shadow:** `#C1A5DC`

### 3.3 Theme: Sky / Blue (Day 19 vibe)
- **Primary blue:** `#4F95D0`
- **Sky mid:** `#79B8DD`
- **Sky base:** `#B4DBEE`
- **Mist:** `#DAEDF5`

### 3.4 Theme: Fire / Red (Day 21 vibe)
- **Warm red:** `#DF1D2D`
- **Hot coral:** `#FC664F`
- **Deep red:** `#B20E23`
- **Maroon shadow:** `#7B1920`
- **Warm highlight:** `#FB9474`

### 3.5 Material/object accents (optional)
- **Wood/leather:** `#793815`
- **Deep shadow brown:** `#2F1714`

---

## 4) Web-ready design tokens

```css
:root{
  /* Neutrals */
  --rw-ink: #141414;
  --rw-white: #FEFEFE;
  --rw-cloud: #F8FBFC;

  /* Purple */
  --rw-lavender-1: #DCC7EE;
  --rw-lavender-2: #D2B8EA;
  --rw-purple: #8956CB;
  --rw-lavender-shadow: #C1A5DC;

  /* Blue */
  --rw-blue: #4F95D0;
  --rw-sky-mid: #79B8DD;
  --rw-sky-1: #B4DBEE;
  --rw-mist: #DAEDF5;

  /* Red */
  --rw-red: #DF1D2D;
  --rw-coral: #FC664F;
  --rw-deep-red: #B20E23;
  --rw-maroon: #7B1920;
  --rw-warm-highlight: #FB9474;

  /* Material accents */
  --rw-wood: #793815;
  --rw-shadow-brown: #2F1714;

  /* Typography */
  --rw-font-heading: "Montserrat", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  --rw-font-body: "Inter", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;

  /* Effects */
  --rw-tracking-wide: 0.22em;
  --rw-radius: 14px;
  --rw-shadow-soft: 0 18px 40px rgba(0,0,0,.25);
  --rw-shadow-ui: 0 10px 24px rgba(0,0,0,.12);
}
```

---

## 5) Backgrounds & gradients (poster-like)

### 5.1 Purple section background
```css
background: radial-gradient(70% 70% at 50% 35%, var(--rw-cloud) 0%, var(--rw-lavender-1) 55%, var(--rw-lavender-2) 100%);
```

### 5.2 Blue section background
```css
background: radial-gradient(70% 70% at 50% 35%, var(--rw-cloud) 0%, var(--rw-mist) 45%, var(--rw-sky-1) 100%);
```

### 5.3 Red hero/event background (use sparingly)
```css
background: radial-gradient(70% 70% at 50% 35%, var(--rw-warm-highlight) 0%, var(--rw-coral) 45%, var(--rw-red) 100%);
color: var(--rw-white);
```

### 5.4 Texture + vignette
- Add a **subtle grain layer** (CSS noise image or light texture PNG).
- Apply a **soft vignette** with a low-opacity radial overlay:
```css
background-image:
  radial-gradient(80% 80% at 50% 40%, rgba(255,255,255,.35), rgba(0,0,0,.10)),
  var(--your-gradient-here);
```

---

## 6) Layout & composition rules

**Hero structure**
- Center-aligned stack with generous vertical spacing.
- The giant hero headline can act as a watermark layer behind a symbol/image.

**Spacing**
- Favor large whitespace: 64–96px top/bottom padding for hero sections.
- Keep a strict hierarchy: crest (small) → label (small caps) → headline (huge) → supporting copy (minimal).

**Imagery**
- Use **one** symbolic hero image per section (avoid clutter).
- Apply a soft shadow to lift the object:
```css
filter: drop-shadow(0 24px 42px rgba(0,0,0,.35));
```

---

## 7) Components (UI styling derived from posters)

### 7.1 Buttons
- Radius: `--rw-radius` (14px)
- Solid theme fill (purple/blue/red) + white text
- Avoid harsh borders; use subtle shadow for depth

Example:
```css
.btn{
  border-radius: var(--rw-radius);
  font-family: var(--rw-font-heading);
  letter-spacing: 0.02em;
  box-shadow: var(--rw-shadow-ui);
  padding: 12px 18px;
}
.btn--primary{ background: var(--rw-purple); color: var(--rw-white); }
.btn--blue{ background: var(--rw-blue); color: var(--rw-white); }
.btn--red{ background: var(--rw-red); color: var(--rw-white); }
```

### 7.2 Cards
- Light background (`--rw-cloud` / white)
- Minimal border or no border
- Soft shadow + subtle texture

```css
.card{
  background: var(--rw-white);
  border-radius: 18px;
  box-shadow: var(--rw-shadow-ui);
}
```

### 7.3 Labels (poster-like uppercase)
```css
.label{
  font-family: var(--rw-font-heading);
  text-transform: uppercase;
  letter-spacing: var(--rw-tracking-wide);
  font-weight: 500;
  font-size: 12px;
}
```

---

## 8) Accessibility & contrast notes

- On light backgrounds, use `--rw-ink` for text.
- On red/coral backgrounds, use **white text** and keep body copy short.
- Ensure buttons meet contrast; if needed, darken the theme color slightly for text overlays.

---

## 9) Implementation guidance (how to keep it “Rockword”)

To preserve the poster identity on web:
- Keep composition **centered** for key campaign pages.
- Use **giant headings** with minimal copy.
- Use **one symbol/object** per hero section.
- Use **texture + vignette** subtly on backgrounds.
- Avoid busy layouts; let the headline and symbol lead.

---

## 10) Quick presets (pick one per page)

### Purple (Calm, sacred, reflective)
- Accent: `--rw-purple`
- Background: Purple gradient
- Buttons: Purple primary

### Blue (Teaching, calm, resources)
- Accent: `--rw-blue`
- Background: Blue gradient
- Buttons: Blue primary

### Red (Revival, urgency, events)
- Accent: `--rw-red`
- Background: Red hero
- Buttons: Red primary
- Use sparingly for impact
