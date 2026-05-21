"use client";

import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();

    router.push("/login");
  }

  return <button onClick={logout}>Logout</button>;
}
