export default function Home() {
  return (
    <main className="bg-rw-purple-gradient text-rw-ink">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 px-6 py-20 text-center">
        <div className="rounded-[18px] bg-rw-white p-10 shadow-rw-ui backdrop-blur">
          <p className="text-[12px] font-medium uppercase tracking-[var(--rw-tracking-wide)] text-rw-purple">
            Tribe Anonymous
          </p>
          <h1 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
            Rockword feedback hub
          </h1>
          <p className="mt-4 text-lg text-rw-ink opacity-80">
            Collect anonymous encouragement and constructive notes, then review them in a calm, centered admin view.
          </p>
        </div>

        <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-2">
          <div className="rounded-[18px] bg-rw-white p-6 text-left shadow-rw-ui">
            <p className="text-[12px] font-medium uppercase tracking-[var(--rw-tracking-wide)] text-rw-purple">
              Flow A
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Positive feedback</h2>
            <p className="mt-2 text-rw-ink opacity-80">
              Purple theme cards and modal for affirmations.
            </p>
          </div>
          <div className="rounded-[18px] bg-rw-white p-6 text-left shadow-rw-ui">
            <p className="text-[12px] font-medium uppercase tracking-[var(--rw-tracking-wide)] text-rw-blue">
              Flow B
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Constructive feedback</h2>
            <p className="mt-2 text-rw-ink opacity-80">
              Blue theme cards, same form structure, saved to Supabase.
            </p>
          </div>
        </div>

        <div className="rounded-[18px] bg-rw-white p-6 shadow-rw-ui">
          <p className="text-sm font-medium text-rw-ink opacity-80">
            Next up: wire the form modal, Supabase insert endpoint, and admin dashboard with real-time updates.
          </p>
        </div>
      </section>
    </main>
  );
}
