import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
  const body = await req.json();

  const event = body.event;

  if (event === "waitlist_signup") {
    await supabase.from("analytics_events").insert({
      event_name: event,
      email: body.properties.email,
      created_at: new Date(),
    });
  }

  return NextResponse.json({ success: true });
}
