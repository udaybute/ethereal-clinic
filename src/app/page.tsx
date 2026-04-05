import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import Mission from "@/components/sections/Mission";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "The Ethereal Clinic | Clinical Serenity Defined",
  description:
    "Experience a new standard of healthcare where world-class medical expertise meets the tranquility of a premium wellness retreat.",
};

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <WhyChooseUs />
      <Services />
      <Mission />
      <Testimonials />
      <FAQ />
      <CTA />
    </SiteLayout>
  );
}
