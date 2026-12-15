import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const STAT_KEY = "pongrad_hub";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ totalVisits: null, configured: false });
    }

    const { data, error } = await supabase
      .from("site_stats")
      .select("total_visits")
      .eq("key", STAT_KEY)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ totalVisits: null, configured: true });
    }

    return NextResponse.json({
      totalVisits: Number(data?.total_visits ?? 0),
      configured: true,
    });
  } catch {
    return NextResponse.json({ totalVisits: null, configured: false });
  }
}

export async function POST() {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ totalVisits: null, configured: false });
    }

    const { data, error } = await supabase.rpc("increment_site_visits", {
      stat_key: STAT_KEY,
    });

    if (error) {
      return NextResponse.json(
        { totalVisits: null, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      totalVisits: Number(data ?? 0),
      configured: true,
    });
  } catch {
    return NextResponse.json(
      { totalVisits: null, error: "Unexpected error" },
      { status: 500 }
    );
  }
}
