import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import FindDoctorClient from "./FindDoctorClient";

export const metadata: Metadata = {
  title: "Find a Doctor",
  description:
    "Search our network of board-certified specialists and find the perfect doctor for your care needs.",
};

export default function FindDoctorPage() {
  return (
    <SiteLayout>
      <FindDoctorClient />
    </SiteLayout>
  );
}
