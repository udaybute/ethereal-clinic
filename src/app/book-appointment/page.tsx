import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule your consultation with one of our world-class specialists. Easy, fast, and completely personalized.",
};

export default function BookAppointmentPage() {
  return (
    <SiteLayout>
      <BookingClient />
    </SiteLayout>
  );
}
