import { NextRequest, NextResponse } from "next/server";
import Papa from "papaparse";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  let query = supabase
    .from("submissions")
    .select("created_at, feedback_type, name, whatsapp, message, is_read")
    .order("created_at", { ascending: false });

  if (startDate) {
    query = query.gte("created_at", `${startDate}T00:00:00Z`);
  }
  if (endDate) {
    query = query.lte("created_at", `${endDate}T23:59:59Z`);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ message: "Failed to fetch submissions" }, { status: 500 });
  }

  const rows = (data || []).map((row) => ({
    Date: new Date(row.created_at).toISOString(),
    Type: row.feedback_type,
    Name: row.name,
    WhatsApp: row.whatsapp ?? "",
    Message: row.message,
    Status: row.is_read ? "read" : "new",
  }));

  const csv = Papa.unparse(rows);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=submissions.csv",
    },
  });
}
