# Implementation Tasks - Tribe Anonymous Feedback App

## Phase 1: Project Setup & Configuration

### 1.1 Initialize Next.js Project
- [ ] Run `npx create-next-app@latest tribe-anonymous --typescript --tailwind --eslint`
- [ ] Configure path aliases in `tsconfig.json` (`@/*` → `src/`)
- [ ] Verify Next.js 14+ with App Router

### 1.2 Install Core Dependencies
```bash
npm install @supabase/supabase-js framer-motion shadcn-ui @hookform/react react-hook-form zod @radix-ui/react-dialog papaparse
npm install -D @types/papaparse
```

### 1.3 Configure Tailwind with Rockword Colors
- [ ] Create [lib/rockword-colors.ts](lib/rockword-colors.ts) with all color tokens (export as const object)
- [ ] Update [app/globals.css](app/globals.css) with CSS variables from color tokens (`:root { --rw-purple: #8956CB; ... }`)
- [ ] Extend [tailwind.config.ts](tailwind.config.ts) to reference CSS variables:
  - `colors: { rw: { purple: 'var(--rw-purple)', blue: 'var(--rw-blue)', ... } }`
  - Use classes like `bg-rw-purple`, `text-rw-ink`, etc.

### 1.4 Set Up Environment Variables
- [ ] Create [.env.local](.env.local) with:
  - `NEXT_PUBLIC_SUPABASE_URL=https://eibppvdcifeoxnmuzrch.supabase.co`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>`
- [ ] Create [.env.example](.env.example) for reference

### 1.5 Initialize Supabase Client
- [ ] Create [lib/supabase/client.ts](lib/supabase/client.ts) with `createBrowserClient()`
- [ ] Create [lib/supabase/server.ts](lib/supabase/server.ts) with `createServerClient()` for API routes
- [ ] Export utility hooks: `useSupabase()`, `useSupabaseSession()`

---

## Phase 2: Database & Authentication Setup

### 2.1 Configure Supabase Project
- [ ] Go to https://supabase.com/dashboard/project/eibppvdcifeoxnmuzrch
- [ ] Enable Email authentication provider (Auth → Providers → Email)
- [ ] Set redirect URL for local dev: `http://localhost:3000/auth/callback`
- [ ] Set redirect URL for production: `https://[your-domain]/auth/callback`

### 2.2 Create Submissions Table
- [ ] In Supabase SQL Editor, run:
```sql
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feedback_type TEXT NOT NULL CHECK (feedback_type IN ('positive', 'negative')),
  name TEXT NOT NULL,
  whatsapp TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_submissions_created_at ON submissions(created_at DESC);
CREATE INDEX idx_submissions_feedback_type ON submissions(feedback_type);
```

### 2.3 Enable Row Level Security (RLS)
- [ ] In Supabase, go to Table: `submissions` → RLS → Enable RLS
- [ ] Create policy "Public INSERT":
  - Target: `submissions`
  - Permission: `INSERT`
  - USING expression: `true` (allow all)
- [ ] Create policy "Authenticated users can SELECT/UPDATE":
  - Target: `submissions`
  - Permission: `SELECT, UPDATE`
  - USING expression: `auth.role() = 'authenticated'`

### 2.4 Create Admin Invite Table (Optional)
- [ ] In Supabase SQL, create:
```sql
CREATE TABLE admin_invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  token TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() + INTERVAL '7 days',
  accepted BOOLEAN DEFAULT FALSE
);
```

---

## Phase 3: Public-Facing Pages

### 3.1 Create Hero/Landing Page
- [ ] Build [app/page.tsx](app/page.tsx):
  - Rockword-aligned hero section (centered layout, giant headline, symbolic image)
  - Apply Purple gradient background from style guide
  - Two clickable cards: "Positive Feedback" (Purple theme) + "Negative Feedback" (Blue theme)
  - Use Framer Motion `motion.div` for entrance animations (stagger)
  - State management for modal visibility

### 3.2 Build Feedback Form Component
- [ ] Create [app/components/FeedbackForm.tsx](app/components/FeedbackForm.tsx):
  - Use `react-hook-form` + `zod` for validation
  - Fields: name (required), whatsapp (optional), message (required)
  - Modal/Dialog from shadcn UI (AnimatePresence + motion.div for slide-up)
  - Submit button POSTs to `/api/submissions`
  - Show success/error toast on submit

### 3.3 Create Auth Callback Route
- [ ] Build [app/auth/callback/route.ts](app/auth/callback/route.ts):
  - Handle Supabase Auth callback after email verification
  - Redirect to `/admin` on success

---

## Phase 4: API Routes

### 4.1 Submissions Insert Endpoint
- [ ] Create [app/api/submissions/route.ts](app/api/submissions/route.ts):
  - POST handler validates input (zod schema)
  - Inserts into `submissions` table via Supabase
  - Returns `{ id, success: true }` on success
  - Returns 400/500 with error message on failure
  - No auth required (public endpoint)

### 4.2 CSV Export Endpoint
- [ ] Create [app/api/submissions/export/route.ts](app/api/submissions/export/route.ts):
  - GET handler with optional query params: `?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`
  - Requires auth (check session)
  - Fetches submissions from Supabase filtered by date range
  - Returns CSV with columns: Date, Type, Name, WhatsApp, Message, Status
  - Sets headers: `Content-Type: text/csv`, `Content-Disposition: attachment`

---

## Phase 5: Admin Dashboard

### 5.1 Admin Layout (Protected)
- [ ] Create [app/admin/layout.tsx](app/admin/layout.tsx):
  - Implement auth check via `useSupabaseSession()`
  - Redirect unauthenticated users to `/auth/login`
  - Render auth UI (sign out, user email display)
  - Children routes inherit protection

### 5.2 Admin Login Page
- [ ] Create [app/auth/login/page.tsx](app/auth/login/page.tsx):
  - Email input + submit
  - Calls `supabase.auth.signInWithOtp()` for magic link auth
  - Show confirmation message: "Check your email for magic link"

### 5.3 Admin Submissions Dashboard
- [ ] Create [app/admin/page.tsx](app/admin/page.tsx):
  - **View Toggle:** Grid/List buttons (state managed via state hook)
  - **Filters:** Date range picker (start/end date inputs)
  - **Grid View:** Use Shadcn Card component, Framer Motion stagger animations
  - **List View:** Table-like component with columns: Date, Type, Name, WhatsApp, Message, Status
  - **Real-time subscription:** 
    - `useEffect` subscribes to `submissions` table changes via `.on('postgres_changes')`
    - Cleanup unsubscribe on unmount
    - Re-fetch submissions on changes
  - **Export Button:** Fetches `/api/submissions/export` with date range params, downloads CSV
  - **Status badge:** Show `new` (unread) / `read` (is_read = true)
  - **Click card/row:** Navigate to `/admin/[id]`

### 5.4 Submission Details Page
- [ ] Create [app/admin/[id]/page.tsx](app/admin/[id]/page.tsx):
  - Display full submission details (name, whatsapp, message, type, created_at)
  - Toggle button to mark as `is_read` (calls Supabase update)
  - Back button to return to dashboard
  - Delete button (optional, calls Supabase delete)
  - Use Blue theme for consistency

---

## Phase 6: UI & Animations

### 6.1 Apply Rockword Design System
- [ ] Global styles in [app/globals.css](app/globals.css):
  - Typography: Montserrat (headings), Inter (body)
  - CSS variables for all Rockword colors
  - Soft shadows: `--rw-shadow-ui: 0 10px 24px rgba(0,0,0,.12)`
  - Border radius: `--rw-radius: 14px`

### 6.2 Implement Framer Motion Animations
- [ ] Hero page: Stagger entrance for heading + cards (delay 0.2s between items)
- [ ] Form modal: Slide up from bottom + fade in
- [ ] Admin grid: Stagger card entrance on load
- [ ] Submission card: Hover scale effect (slight scale-up)

### 6.3 Shadcn UI Integration
- [ ] Use `npx shadcn-ui@latest add card button dialog input label`
- [ ] Customize button/card colors via Tailwind classes (e.g., `bg-rw-purple`, `text-rw-white`)

---

## Phase 7: Testing & Deployment

### 7.1 Testing
- [ ] Test public flow: Submit feedback (both positive/negative) → verify in Supabase
- [ ] Test admin auth: Sign in with magic link → access dashboard
- [ ] Test real-time: Open admin on 2 browsers, submit feedback on public page, verify real-time update
- [ ] Test CSV export: Export with date range, verify columns and formatting
- [ ] Test status toggle: Mark submission as read, verify `is_read` in Supabase

### 7.2 Deploy to Vercel
- [ ] Push repo to GitHub
- [ ] Connect to Vercel: https://vercel.com/new
- [ ] Add environment variables in Vercel project settings
- [ ] Deploy and set production redirect URL in Supabase Auth
- [ ] Test end-to-end on live URL

### 7.3 Documentation
- [ ] Update [README.md](README.md) with:
  - Setup instructions
  - Environment variables
  - Deployment steps
  - Feature overview

---

## File Structure Reference

```
tribe-anonymous/
├── .github/
│   ├── copilot-instructions.md
│   └── prompts/
│       └── plan-tribeAnonymousFeedbackApp.prompt.md
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                    # Home/landing page
│   ├── api/
│   │   ├── submissions/
│   │   │   ├── route.ts            # POST submissions
│   │   │   └── export/
│   │   │       └── route.ts        # GET CSV export
│   │   └── auth/
│   │       └── callback/
│   │           └── route.ts        # Supabase callback
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx            # Magic link login
│   │   └── callback/
│   │       └── page.tsx            # Auth callback
│   ├── admin/
│   │   ├── layout.tsx              # Protected layout
│   │   ├── page.tsx                # Submissions dashboard
│   │   └── [id]/
│   │       └── page.tsx            # Submission details
│   └── components/
│       ├── FeedbackForm.tsx        # Form modal
│       ├── FeedbackCard.tsx        # Hero cards
│       └── SubmissionCard.tsx      # Admin submission card
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── rockword-colors.ts
│   └── hooks/
│       └── useSupabaseSession.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .env.local
```
