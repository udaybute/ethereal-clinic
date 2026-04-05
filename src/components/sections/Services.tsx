"use client";

import Link from "next/link";
import { ChevronRight, Heart, Microscope, Zap, Brain, Bone, Baby } from "lucide-react";
import { Stagger, StaggerItem, FadeIn } from "@/components/ui/MotionWrapper";

const services = [
  {
    icon: Heart,
    color: "primary",
    title: "Primary Care",
    description:
      "Comprehensive health management focused on prevention, longevity, and personalized wellness plans for you and your family.",
    features: ["Annual Longevity Screening", "24/7 Digital Concierge"],
    href: "/services#primary-care",
  },
  {
    icon: Microscope,
    color: "tertiary",
    title: "Specialized Treatments",
    description:
      "Advanced diagnostic capabilities and specialized intervention in cardiology, neurology, and integrative medicine.",
    features: ["Non-Invasive Diagnostics", "Elite Sports Medicine"],
    href: "/services#specialized",
  },
  {
    icon: Zap,
    color: "secondary",
    title: "Urgent Care",
    description:
      "Rapid, high-quality care for non-life-threatening emergencies in a calm, efficient environment without the wait.",
    features: ["On-site Advanced Imaging", "Surgical Consultations"],
    href: "/services#urgent-care",
  },
  {
    icon: Brain,
    color: "primary",
    title: "Neurology",
    description:
      "Expert neurological diagnostics and treatment for disorders of the brain, spinal cord, and nervous system.",
    features: ["3D Brain Imaging", "Neuro Rehabilitation"],
    href: "/services#neurology",
  },
  {
    icon: Bone,
    color: "tertiary",
    title: "Orthopedics",
    description:
      "Comprehensive musculoskeletal care from sports injuries to joint replacements with minimal recovery times.",
    features: ["Minimally Invasive Surgery", "Physical Therapy"],
    href: "/services#orthopedics",
  },
  {
    icon: Baby,
    color: "secondary",
    title: "Pediatrics",
    description:
      "Compassionate care for newborns through teenagers in a welcoming, child-friendly environment.",
    features: ["Developmental Screening", "Vaccination Programs"],
    href: "/services#pediatrics",
  },
];

const colorMap = {
  primary: {
    bg: "bg-[#d6e3ff]/50",
    icon: "text-[#00478d]",
    hover: "hover:border-[#00478d]/20",
    gradient: "from-[#00478d]/5",
    badge: "bg-[#d6e3ff] text-[#00478d]",
    checkmark: "text-[#00478d]",
  },
  secondary: {
    bg: "bg-[#c4e8f8]/50",
    icon: "text-[#416371]",
    hover: "hover:border-[#416371]/20",
    gradient: "from-[#416371]/5",
    badge: "bg-[#c4e8f8] text-[#416371]",
    checkmark: "text-[#416371]",
  },
  tertiary: {
    bg: "bg-[#9df4ce]/30",
    icon: "text-[#00523b]",
    hover: "hover:border-[#00523b]/20",
    gradient: "from-[#00523b]/5",
    badge: "bg-[#9df4ce] text-[#00523b]",
    checkmark: "text-[#00523b]",
  },
};

export default function Services() {
  return (
    <section className="py-24 lg:py-32 bg-[#f3f4f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="chip-peace mb-4 inline-flex">Our Offerings</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#00478d] mb-4 leading-tight">
              Precision Services
            </h2>
            <p className="text-lg text-[#424752] max-w-xl leading-relaxed">
              Medical services refined for efficiency and empathy — all under
              one extraordinary roof.
            </p>
          </div>
          <Link
            href="/services"
            className="group flex items-center gap-2 text-[#00478d] font-bold text-sm hover:gap-3 transition-all shrink-0"
          >
            View Full Directory
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>

        {/* Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const colors = colorMap[service.color as keyof typeof colorMap];
            const Icon = service.icon;
            return (
              <StaggerItem key={service.title}>
                <Link
                  href={service.href}
                  className={`group relative bg-white rounded-3xl p-8 border border-[#e7e8e9] ${colors.hover} transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,71,141,0.08)] flex flex-col h-full overflow-hidden`}
                >
                  {/* Hover gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl`}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-6`}
                    >
                      <Icon size={24} className={colors.icon} />
                    </div>

                    {/* Title & desc */}
                    <h3 className="text-xl font-bold text-[#191c1d] mb-3 font-manrope">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#424752] leading-relaxed mb-5 flex-1">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="flex flex-col gap-2 mb-6">
                      {service.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-center gap-2 text-xs text-[#424752]`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <path
                              d="M2 7L5.5 10.5L12 3.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={colors.checkmark}
                            />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="flex items-center gap-1 text-sm font-bold text-[#00478d] group-hover:gap-2 transition-all">
                      Explore
                      <ChevronRight
                        size={15}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
