import { ArtworksSection } from "@/components/ArtworksSection";
import { BiographySection } from "@/components/BiographySection";
import { BrandSection } from "@/components/BrandSection";
import { Hero } from "@/components/Hero";
import { PizzeriaVisionSection } from "@/components/PizzeriaVisionSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <main>
        <Hero />
        <BiographySection />
        <ArtworksSection />
        <BrandSection />
        <PizzeriaVisionSection />
      </main>
      <SiteFooter />
    </div>
  );
}
