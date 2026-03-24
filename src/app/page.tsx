import { AboutSection } from "@/components/AboutSection";
import { HeroSection } from "@/components/HeroSection";
import { ProductRange } from "@/components/ProductRange";
import { QualitySection } from "@/components/QualitySection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ValueProps } from "@/components/ValueProps";

/**
 * Marketing landing page for Vrinda water brand.
 */
export default function HomePage(): React.ReactElement {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ValueProps />
        <ProductRange />
        <QualitySection />
        <AboutSection />
      </main>
      <SiteFooter />
    </>
  );
}
