import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const supabase = await createServerSupabase();

    const fileExt = file.name.split(".").pop();

    const fileName = `${crypto.randomUUID()}.${fileExt}`;

    const { error } = await supabase.storage
      .from("landing-assets")
      .upload(fileName, file);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("landing-assets").getPublicUrl(fileName);

    return NextResponse.json({
      url: publicUrl,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
