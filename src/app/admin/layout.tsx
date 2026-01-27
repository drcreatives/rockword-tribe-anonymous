import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      redirect("/auth/login");
    }

    async function signOut() {
      "use server";
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut();
      redirect("/auth/login");
    }

    return (
      <div className="min-h-screen bg-rw-blue-gradient px-6 py-10 text-rw-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-rw-white/85 p-6 shadow-rw-soft backdrop-blur">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rw-ink/60">Admin</p>
              <h1 className="text-3xl font-extrabold text-rw-ink">Submissions Dashboard</h1>
              {session?.user?.email && (
                <p className="text-sm text-rw-ink/70">Signed in as {session.user.email}</p>
              )}
            </div>
            <form action={signOut} className="self-start sm:self-auto">
              <button
                type="submit"
                className="rounded-rw border border-rw-cloud px-4 py-2 text-sm font-semibold text-rw-ink shadow-rw-ui hover:bg-rw-cloud"
              >
                Sign out
              </button>
            </form>
          </header>
          <main>{children}</main>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Admin layout error:", error);
    redirect("/auth/login");
  }
}
