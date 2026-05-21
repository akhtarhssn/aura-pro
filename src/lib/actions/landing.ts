"use server";

import { createServerSupabase } from "@/lib/supabase/server";

export async function updateLandingSection(
  id: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: Record<string, any>,
) {
  const supabase = await createServerSupabase();

  const { error } = await supabase
    .from("landing_sections")
    .update(payload)
    .eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Failed to update section");
  }

  return true;
}
