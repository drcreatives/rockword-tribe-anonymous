import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import SubmissionDetailClient from "./SubmissionDetailClient";

export const dynamic = "force-dynamic";

export default async function SubmissionDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const { data, error } = await supabase
    .from("submissions")
    .select("id, name, whatsapp, appreciation, constructive_feedback, encouragement, is_read, created_at")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound();
  }

  const currentReadState = data.is_read;

  async function toggleRead() {
    "use server";
    const supabase = await createSupabaseServerClient();
    await supabase
      .from("submissions")
      .update({ is_read: !currentReadState })
      .eq("id", id);
    revalidatePath(`/admin/${id}`);
    redirect(`/admin/${id}`);
  }

  return <SubmissionDetailClient data={data} toggleReadAction={toggleRead} />;
}
