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

  // Validate next parameter to prevent open redirect - must be relative path
  const isValidRedirect = next.startsWith("/") && !next.startsWith("//");
  const redirectPath = isValidRedirect ? next : "/admin";
  
  const url = new URL(redirectPath, request.url);
  return NextResponse.redirect(url);
}
