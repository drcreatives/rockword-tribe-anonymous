import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/admin";

  if (!code) {
    const url = new URL("/auth/login?error=missing_code", request.url);
    return NextResponse.redirect(url);
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    const url = new URL(`/auth/login?error=${encodeURIComponent(error.message)}`, request.url);
    return NextResponse.redirect(url);
  }

  const url = new URL(next, request.url);
  return NextResponse.redirect(url);
}
