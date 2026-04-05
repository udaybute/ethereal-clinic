"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-[#00478d] to-[#005eb8]">
      {/* Background accent */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background:
            "linear-gradient(to left, rgba(0,94,184,0.35) 0%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#9df4ce]/10 blur-[60px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left */}
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 font-manrope leading-tight">
              Experience Healthcare
              <br />
              <span className="text-[#a9c7ff]">Refined.</span>
            </h2>
            <p className="text-[#d6e3ff] text-lg max-w-xl leading-relaxed">
              Join our waitlist for priority access. Limited spaces available
              for new concierge members this season.
            </p>
          </FadeIn>

          {/* Right */}
          <FadeIn delay={0.15} className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <Link
              href="/book-appointment"
              className="group inline-flex items-center gap-2.5 bg-white text-[#00478d] px-10 py-4 rounded-2xl font-bold text-base hover:bg-[#d6e3ff] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 active:scale-95"
            >
              Book Now
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <div className="glass-dark rounded-2xl px-5 py-3 flex items-center gap-2.5 text-white text-sm font-bold uppercase tracking-tight">
              <BadgeCheck size={18} className="text-[#9df4ce]" />
              12 Spots Left This Month
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
