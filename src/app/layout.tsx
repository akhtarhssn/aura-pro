import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import { PostHogProvider } from "@/components/PostHogProvider";
import { PostHogPageView } from "@/components/PostHogPageView";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Aura Pro — Next-Generation Headphones",
  description:
    "Experience the future of sound with Aura Pro. 40mm neodymium drivers, 60-hour battery, and industry-leading ANC. Engineered without compromise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-[#08080a]"
        suppressHydrationWarning={true}
      >
        <PostHogProvider>
          {/* Grain overlay — fixed on top of everything */}
          <div className="grain" aria-hidden="true" />
          <CustomCursor />
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
