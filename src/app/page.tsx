import HeroScene from "@/components/HeroScene";
import Navbar from "@/components/Navbar";
import FeaturesSection from "@/components/FeaturesSection";
import DesignSection from "@/components/DesignSection";
import SpecsSection from "@/components/SpecsSection";
import AppSection from "@/components/AppSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="w-full bg-[#08080a]">
        <Navbar />
        <HeroScene />
        <FeaturesSection />
        <DesignSection />
        <SpecsSection />
        <AppSection />
        <CTASection />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
