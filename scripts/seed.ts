import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function seed() {
  // WAITLIST USERS
  await supabase.from("waitlist_users").insert([
    {
      name: "Alex Rivera",
      email: "alex@studio.com",
      tier: "VIP",
      status: "verified",
      country: "United States",
    },
    {
      name: "Sarah Chen",
      email: "sarah@tech.io",
      tier: "Beta",
      status: "pending",
      country: "Singapore",
    },
    {
      name: "Marcus Thorne",
      email: "marcus@luxury.ai",
      tier: "Platinum",
      status: "verified",
      country: "Germany",
    },
  ]);

  // ANALYTICS
  await supabase.from("analytics_snapshots").insert([
    {
      visitors: 842500,
      conversions: 40212,
      revenue: 12400000,
      conversion_rate: 4.82,
    },
  ]);

  // CONTENT
  await supabase.from("site_content").insert([
    {
      section: "hero",
      key: "hero_title",
      value: "Sound Redefined",
    },
    {
      section: "hero",
      key: "hero_subtitle",
      value: "Engineered for audiophiles.",
    },
  ]);

  // FEATURES
  await supabase.from("features").insert([
    {
      title: "Acoustic Integrity",
      stat: "40kHz",
      image_url: "/assets/macro-driver.png",
      sort_order: 1,
    },
    {
      title: "Infinite Comfort",
      stat: "250g",
      image_url: "/assets/macro-leather.png",
      sort_order: 2,
    },
  ]);

  console.log("Database seeded.");
}

seed();
