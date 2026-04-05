import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import HealthTipsClient from "./HealthTipsClient";

export const metadata: Metadata = {
  title: "Health Tips & Insights",
  description:
    "Expert health advice, wellness insights, and medical news from the specialists at The Ethereal Clinic.",
};

export default function HealthTipsPage() {
  return (
    <SiteLayout>
      <HealthTipsClient />
    </SiteLayout>
  );
}
