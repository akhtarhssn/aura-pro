"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

export default function LoginPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log("LOGIN DATA", data);
    console.log("LOGIN ERROR", error);

    if (error) {
      alert(error.message);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050816] text-white">
      <div className="w-full max-w-md rounded-4xl border border-white/10 bg-white/3 p-8 backdrop-blur-2xl">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-300/70">
          Aura Control Center
        </p>

        <h1 className="text-4xl font-semibold tracking-tight">Welcome Back</h1>

        <p className="mt-3 text-white/50">
          Sign in to manage immersive experiences.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-2xl border border-white/10 bg-white/4 px-5 py-4 outline-none transition-all focus:border-violet-500/40"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-white/10 bg-white/4 px-5 py-4 outline-none transition-all focus:border-violet-500/40"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full rounded-2xl bg-linear-to-r from-violet-600 to-cyan-500 py-4 font-medium transition-all hover:scale-[1.02]"
          >
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
}
