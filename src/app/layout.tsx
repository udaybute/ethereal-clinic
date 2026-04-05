import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope-var",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter-var",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Ethereal Clinic | Clinical Serenity Defined",
    template: "%s | The Ethereal Clinic",
  },
  description:
    "Experience a new standard of healthcare where world-class medical expertise meets the tranquility of a premium wellness retreat.",
  keywords: [
    "clinic",
    "healthcare",
    "premium medical",
    "doctor",
    "specialist",
    "appointment",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "The Ethereal Clinic",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col antialiased bg-[#f8f9fa] text-[#191c1d]">
        {children}
      </body>
    </html>
  );
}
