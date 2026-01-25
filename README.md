# Rockword Tribe Anonymous

Public repository for the Rockword / Tribe Anonymous brand site, guided by the Rockword sacred-modern style guide.

## Vision
- Sacred-modern minimalism with a single symbolic focal point per section
- Giant Montserrat headings, generous whitespace, soft shadows and radial gradients
- Themed by page (purple for reflective, blue for informational, red sparingly for urgency)

## What's here
- Next.js 14 app router scaffold with Tailwind v4
- Rockword color tokens in CSS, Tailwind theme, and `src/lib/rockword-colors.ts`
- .github instructions and prompts for build guidance
- Rockword style guide defining colors, typography, and component rules

## Getting started
1) Install dependencies

```bash
npm install
```

2) Run the dev server

```bash
npm run dev
```

3) Environment

- Create `.env.local` with Supabase keys (see `.github/implementation-tasks.md` for values to add)

## Next steps
1. Wire the feedback form modal and POST `/api/submissions`
2. Add Supabase auth for the admin area
3. Build the admin dashboard with real-time updates and CSV export
4. Apply Rockword hero composition (crest → label → headline → symbol) with motion

## Repo links
- Default branch: main
- Style guide: rockword-style-guide.md
- Implementation tasks: .github/implementation-tasks.md
