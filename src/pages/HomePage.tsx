import { CallToAction } from "@/components/home/CallToAction";
import { HeroSection } from "@/components/home/HeroSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { useAdmin } from "@/contexts/AdminContext";
import { usePageMeta } from "@/hooks/usePageMeta";

export function HomePage() {
  const { data } = useAdmin();

  usePageMeta(
    data.site.name,
    "Luba Technologies builds independently deployed, branded business applications. The first product is Luba Café.",
  );

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProductsSection />
      <CallToAction />
    </>
  );
}
