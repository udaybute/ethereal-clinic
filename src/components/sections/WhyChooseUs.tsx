"use client";

import { Users, Cpu, Sparkles, Clock, Award, HeartPulse } from "lucide-react";
import { Stagger, StaggerItem, FadeIn } from "@/components/ui/MotionWrapper";

const reasons = [
  {
    icon: Users,
    title: "World-Class Specialists",
    body: "Our practitioners are recruited from the nation's leading medical institutions and research centers.",
    color: "primary",
  },
  {
    icon: Cpu,
    title: "State-of-the-Art Tech",
    body: "Leveraging AI-assisted diagnostics and 3D imaging for unprecedented medical accuracy.",
    color: "tertiary",
  },
  {
    icon: Sparkles,
    title: "Bespoke Care Plans",
    body: "Every journey is unique. We tailor recovery and wellness protocols to your biological signature.",
    color: "secondary",
  },
  {
    icon: Clock,
    title: "Zero Wait Guarantee",
    body: "We respect your time. Our scheduling system ensures you're seen within minutes of your appointment.",
    color: "primary",
  },
  {
    icon: Award,
    title: "Award-Winning Care",
    body: "Recognized by national health organizations for excellence in patient outcomes and satisfaction.",
    color: "tertiary",
  },
  {
    icon: HeartPulse,
    title: "Holistic Wellness",
    body: "We treat the whole person — mind, body, and spirit — not just the immediate medical condition.",
    color: "secondary",
  },
];

const colorMap = {
  primary: { bg: "bg-[#d6e3ff]/60", icon: "text-[#00478d]", glow: "shadow-[0_0_30px_rgba(0,71,141,0.1)]" },
  secondary: { bg: "bg-[#c4e8f8]/60", icon: "text-[#416371]", glow: "shadow-[0_0_30px_rgba(65,99,113,0.1)]" },
  tertiary: { bg: "bg-[#9df4ce]/40", icon: "text-[#00523b]", glow: "shadow-[0_0_30px_rgba(0,82,59,0.1)]" },
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span className="chip-peace mb-4 inline-flex">Why Us</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#00478d] mb-5">
            Redefining the Standards
          </h2>
          <p className="text-lg text-[#424752] max-w-2xl mx-auto leading-relaxed">
            We combine elite medical training with a patient-first ethos that
            prioritizes your comfort, clarity, and complete recovery.
          </p>
        </FadeIn>

        {/* Cards */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => {
            const colors = colorMap[r.color as keyof typeof colorMap];
            const Icon = r.icon;
            return (
              <StaggerItem key={r.title}>
                <div
                  className={`glass rounded-[2rem] p-8 hover:-translate-y-2 hover:${colors.glow} transition-all duration-500 h-full`}
                >
                  <div
                    className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-6`}
                  >
                    <Icon size={24} className={colors.icon} />
                  </div>
                  <h3 className="text-xl font-bold text-[#191c1d] mb-3 font-manrope">
                    {r.title}
                  </h3>
                  <p className="text-sm text-[#424752] leading-relaxed">{r.body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
