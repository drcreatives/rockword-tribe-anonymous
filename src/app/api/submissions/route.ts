import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const submissionSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    whatsapp: z.string().optional(),
    appreciation: z.string().min(1, "Appreciation is required"),
    constructive_feedback: z.string().optional(),
    encouragement: z.string().optional(),
  })
  .refine(
    (data) => {
      // If constructive_feedback is provided, encouragement must also be provided
      if (data.constructive_feedback && !data.encouragement) {
        return false;
      }
      return true;
    },
    {
      message: "Encouragement is required when constructive feedback is provided",
      path: ["encouragement"],
    }
  );

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = submissionSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { name, whatsapp, appreciation, constructive_feedback, encouragement } =
      validation.data;

    // Create Supabase client with anon key for public insertions
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { error } = await supabase
      .from("submissions")
      .insert([
        {
          name,
          whatsapp: whatsapp || null,
          appreciation,
          constructive_feedback: constructive_feedback || null,
          encouragement: encouragement || null,
        },
      ]);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { message: "Failed to save submission" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
