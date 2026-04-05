"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Stagger, StaggerItem, FadeIn } from "@/components/ui/MotionWrapper";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Executive Director",
    quote:
      "The level of care here is incomparable. I've never felt so heard by a medical team. The environment alone reduces my blood pressure the moment I walk in.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b776?w=120&q=80",
    rating: 5,
  },
  {
    name: "Dr. Michael Reed",
    role: "Renewed Mobility Patient",
    quote:
      "As a fellow physician, I can attest to their state-of-the-art tech. They caught an issue my previous clinic missed for years. Truly clinical serenity defined.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
    rating: 5,
  },
  {
    name: "Elena Sterling",
    role: "Integrative Health Patient",
    quote:
      "Beyond treatment, they provide tranquility. The concierge service handled all my insurance hurdles so I could focus entirely on my recovery journey.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    rating: 5,
  },
  {
    name: "James Okonkwo",
    role: "Cardiology Patient",
    quote:
      "World-class cardiologists who genuinely listened. The diagnostic tools here are unlike anything I'd seen before. My recovery exceeded all expectations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Neurology Patient",
    quote:
      "From the moment I arrived, I felt I was in safe hands. The neurological team is not only expert but genuinely compassionate. I'm living proof of their excellence.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    rating: 5,
  },
  {
    name: "Marcus Webb",
    role: "Orthopedic Patient",
    quote:
      "After my surgery, the recovery plan they designed was remarkable. Back to running marathons in four months. The facility itself feels more like a luxury spa.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-[#001a3d] relative overflow-hidden">
      {/* Background glows */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,71,141,0.4) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,94,184,0.3) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span className="chip-peace mb-4 inline-flex">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 font-manrope">
            Healing Journeys
          </h2>
          <p className="text-[#a9c7ff] text-lg italic font-light max-w-xl mx-auto">
            "Our success is measured by the vibrant lives of our patients."
          </p>
        </FadeIn>

        {/* Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="glass-dark rounded-[2rem] p-7 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-[#9df4ce] fill-[#9df4ce]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#d6e3ff] text-sm leading-relaxed italic flex-1 mb-6">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#d6e3ff]/20 shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-[#a9c7ff] text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
