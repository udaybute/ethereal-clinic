import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import ExpertsClient from "./ExpertsClient";

export const metadata: Metadata = {
  title: "Our Experts",
  description:
    "Meet the elite team of board-certified specialists who make The Ethereal Clinic a leader in modern healthcare.",
};

export default function OurExpertsPage() {
  return (
    <SiteLayout>
      <ExpertsClient />
    </SiteLayout>
  );
}
