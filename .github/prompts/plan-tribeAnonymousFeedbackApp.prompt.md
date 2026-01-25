## Plan: Build Tribe Anonymous Feedback App (Revised)

**TL;DR:** Initialize Next.js 14+ with App Router, Supabase (auth + database), Tailwind with Rockword color tokens, Shadcn UI, and Framer Motion. Public flow: 2 hero cards → modal form → Supabase insert. Admin dashboard: Supabase Auth login → grid/list submissions with real-time updates + CSV export.

### Steps

1. **Initialize Next.js + Tailwind configuration** with TypeScript, install `supabase`, `framer-motion`, `shadcn-ui`, `@hookform/react`. Create [tailwind.config.ts](tailwind.config.ts) extending `theme.colors` with Rockword palette as Tailwind utilities (`bg-rw-purple`, `text-rw-ink`, etc.) using CSS variable fallbacks for flexibility.

2. **Set up Supabase project** — Configure authentication (enable Email provider for admin), create `submissions` table with schema (id UUID, feedback_type text, name text, whatsapp text nullable, message text, created_at timestamp, is_read boolean). Enable RLS with policy: public can INSERT, only authenticated admin can SELECT/UPDATE.

3. **Create public-facing routes** — [app/page.tsx](app/page.tsx) with Rockword hero (centered layout, giant headline, symbolic image). Two clickable cards below using Purple theme (Positive) and Blue theme (Negative). Clicking opens modal with [app/components/FeedbackForm.tsx](app/components/FeedbackForm.tsx) that POSTs to `/api/submissions` endpoint.

4. **Build `/admin` protected routes** — [app/admin/layout.tsx](app/admin/layout.tsx) enforces Supabase Auth login redirect. [app/admin/page.tsx](app/admin/page.tsx) displays submissions in grid/list toggle view with real-time Supabase subscriptions. Add `/admin/[id]/page.tsx` for individual submission details (read/unread toggle, contact info display).

5. **Implement real-time updates + CSV export** — Use Supabase `onAuthStateChange()` in admin layout for session management. Set up real-time listener on `submissions` table in admin page using `.on('postgres_changes')` to re-fetch grid when new submissions arrive. Create `/api/submissions/export` endpoint returning CSV with columns: Date, Type, Name, WhatsApp, Message, Status.

6. **Align UI with Rockword design** — Use Shadcn cards for submission items (light backgrounds, soft shadows). Framer Motion stagger animations on grid load and card entrance. Form modal slides from bottom with `motion.div`. Admin page uses Blue theme for layout consistency.

### Locked-In Decisions

1. **Rockword colors in Tailwind:** CSS variables in [globals.css](app/globals.css) + Tailwind config references them. Single source of truth for easy adjustments.

2. **Admin onboarding:** Create primary admin account manually in Supabase dashboard. Implement invite email feature to onboard additional admins.

3. **Real-time subscription:** Disconnect listener on navigate away, reconnect on return to admin page (saves resources, React `useEffect` cleanup pattern).

4. **CSV export scope:** All submissions in database with date range picker to filter export by created_at range.

5. **Submission status:** Boolean `is_read` field only (new/read states).

### Implementation Checklist

- [ ] Initialize Next.js with `create-next-app`
- [ ] Install dependencies: supabase, framer-motion, shadcn-ui, @hookform/react, papaparse (for CSV)
- [ ] Configure Tailwind with Rockword color tokens
- [ ] Set up Supabase project (auth, database, RLS policies)
- [ ] Create submissions table schema
- [ ] Build public hero page with 2 feedback cards
- [ ] Build feedback form component (modal/form)
- [ ] Create API route for submissions insert
- [ ] Build admin login/layout with auth protection
- [ ] Build admin submissions grid/list view
- [ ] Implement real-time subscriptions
- [ ] Build submission details page
- [ ] Create CSV export endpoint
- [ ] Apply Framer Motion animations
- [ ] Test end-to-end flow
- [ ] Deploy to Vercel
