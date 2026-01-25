"use client";

import { FormEvent, useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const initialError = (() => {
    if (typeof window === "undefined") return { status: "idle" as const, message: "" };
    const params = new URLSearchParams(window.location.search);
    const errorParam = params.get("error");
    if (!errorParam) return { status: "idle" as const, message: "" };
    
    if (errorParam === "missing_code") {
      return { 
        status: "error" as const, 
        message: "Authentication code is missing. Please try again." 
      };
    }
    
    // Safely decode URI component with fallback
    let message = errorParam;
    try {
      message = decodeURIComponent(errorParam.replace(/\+/g, " "));
    } catch {
      // If decoding fails, use the original with + replaced
      message = errorParam.replace(/\+/g, " ");
    }
    return { status: "error" as const, message };
  })();

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(initialError.status);
  const [errorMessage, setErrorMessage] = useState(initialError.message);

  const handleMagicLinkSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
      return;
    }

    setStatus("sent");
  };

  return (
    <div className="min-h-screen bg-rw-blue-gradient px-6 py-12 text-rw-ink">
      <div className="mx-auto flex max-w-lg flex-col gap-8 rounded-3xl bg-rw-white/80 p-8 shadow-rw-soft backdrop-blur">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rw-ink/60">Admin Access</p>
          <h1 className="mt-3 text-4xl font-extrabold text-rw-ink">Sign in to Dashboard</h1>
          <p className="mt-2 text-sm text-rw-ink/70">We will email you a magic link to enter.</p>
        </div>

        <form onSubmit={handleMagicLinkSubmit} className="space-y-5">
          <div>
            <label htmlFor="email-input" className="block text-sm font-medium text-rw-ink">Work email</label>
            <input
              id="email-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={status === "sent"}
              className="mt-2 w-full rounded-rw border border-rw-cloud bg-rw-white px-4 py-3 text-rw-ink placeholder:text-rw-ink/50 focus:border-rw-blue focus:outline-none disabled:opacity-50"
            />
          </div>

          {status === "error" && (
            <div className="rounded-rw bg-rw-coral/10 px-4 py-3 text-sm text-rw-red">{errorMessage}</div>
          )}

          {status === "sent" && (
            <div className="rounded-rw bg-rw-mist px-4 py-3 text-sm text-rw-ink">
              ✓ Magic link sent! Check your email and click the link to sign in.
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="w-full rounded-rw bg-rw-blue px-4 py-3 text-sm font-semibold text-rw-white shadow-rw-ui transition hover:opacity-90 disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send magic link"}
          </button>
        </form>
      </div>
    </div>
  );
}
