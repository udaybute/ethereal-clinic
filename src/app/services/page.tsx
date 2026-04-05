import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our comprehensive range of medical services — from primary care to advanced specialties, all in one world-class facility.",
};

export default function ServicesPage() {
  return (
    <SiteLayout>
      <ServicesClient />
    </SiteLayout>
  );
}
