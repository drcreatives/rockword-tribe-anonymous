## Plan: Unified Multi-Stage Feedback Form (Revised)

**TL;DR:** Restructure feedback into a progressive 3-stage form (Appreciation → unlock Constructive Feedback → unlock Encouragement if constructive is filled). Migrate `message` → `appreciation`, remove `feedback_type` entirely, and add instruction text on home page explaining the feedback process before users open the form.

### Steps

1. **Update database schema** — Add three new columns to `submissions` table: `appreciation` (TEXT, required), `constructive_feedback` (TEXT, nullable), `encouragement` (TEXT, nullable with constraint: required only if `constructive_feedback` is not null). Migrate existing `message` values to `appreciation`, then drop the `message` and `feedback_type` columns. Update RLS policies if needed.

2. **Add feedback instructions to home page** — Update [app/page.tsx](app/page.tsx) to include a section describing the three-stage feedback process (e.g., "Share what you appreciate, optionally provide constructive feedback, and if you do, share an encouragement"). This text appears above the feedback form trigger button/cards.

3. **Refactor FeedbackForm component** — Redesign [app/components/FeedbackForm.tsx](app/components/FeedbackForm.tsx) with progressive reveal: Stage 1 (Appreciation field only, enabled by default), Stage 2 (Constructive Feedback field, unlocks once Appreciation has content), Stage 3 (Encouragement field, unlocks only if Constructive Feedback has content). Use conditional rendering with visual indicators (e.g., "Complete the above to continue"). Submit button disables until all required fields are complete.

4. **Update Zod validation schema** — Modify [app/api/submissions/route.ts](app/api/submissions/route.ts) to validate: `appreciation` required + non-empty, `constructive_feedback` optional, `encouragement` required only if `constructive_feedback` is provided (use `.refine()` for cross-field validation). Remove `feedback_type` from schema entirely.

5. **Update API submission logic** — Modify POST handler to accept `appreciation`, `constructive_feedback`, `encouragement` (no `feedback_type`). Validate conditional logic and insert all fields into database. Update error responses to clarify which field failed.

6. **Update Submission type and admin queries** — Remove `feedback_type` from `Submission` type in [app/admin/page.tsx](app/admin/page.tsx). Remove feedback type badge and filter buttons from the admin header. Update data query to select only remaining columns (date, name, whatsapp, is_read, plus the three new fields).

7. **Refactor admin grid/list display** — Update card rendering to show `appreciation`, `constructive_feedback` (with "Not provided" fallback), and `encouragement` with clear section labels. Adjust layout for three sections (use collapsible/tabs if space is constrained, or multi-section card). Remove feedback type badge.

8. **Update submission detail view** — Modify [app/admin/[id]/SubmissionDetailClient.tsx](app/admin/[id]/SubmissionDetailClient.tsx) to display the three feedback fields with distinct section headings (e.g., "Appreciation", "Constructive Feedback", "Encouragement") and handle missing fields gracefully.

9. **Update CSV export** — Modify [app/api/submissions/export/route.ts](app/api/submissions/export/route.ts) to include three separate columns: `appreciation`, `constructive_feedback`, `encouragement` (instead of `message` and `type`). Replace feedback type column with these three.

### Implementation Order (Dependency Chain)

1. Database schema migration (Step 1)
2. Zod schema update (Step 4) — blocking for API validation
3. API submission logic (Step 5) — depends on Step 4
4. FeedbackForm component (Step 3) — depends on API accepting new fields
5. Home page instructions + form trigger (Step 2)
6. Admin type and queries (Step 6) — depends on DB schema finalized
7. Admin grid/list display (Step 7) — depends on Step 6
8. Admin detail view (Step 8) — depends on Step 6
9. CSV export (Step 9) — depends on Step 6
