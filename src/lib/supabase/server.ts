import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function createSupabaseServerClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Missing Supabase environment variables");
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name) {
        return cookieStore.get(name)?.value;
      },
      set(name, value, options) {
        try {
          cookieStore.set(name, value, options);
        } catch (error) {
          // Cookie set failed - this can happen in certain contexts
          console.error("Failed to set cookie:", error);
        }
      },
      remove(name, options) {
        try {
          cookieStore.delete(name);
        } catch (error) {
          // Cookie delete failed - this can happen in certain contexts
          console.error("Failed to delete cookie:", error);
        }
      },
    },
  });
}
