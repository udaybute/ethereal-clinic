"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/MotionWrapper";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "15K+", label: "Patients Annually" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "120+", label: "Board-Certified Doctors" },
  { value: "25+", label: "Specialties Covered" },
];

function CountUp({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-3xl font-extrabold text-[#00478d] font-manrope">{value}</p>
      <p className="text-sm text-[#424752] mt-1">{label}</p>
    </motion.div>
  );
}

export default function Mission() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <FadeIn direction="left" className="relative">
            {/* Decorative tilted bg */}
            <div className="absolute -inset-6 bg-[#00478d]/5 rounded-[3rem] -rotate-2 pointer-events-none" />
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,71,141,0.15)]">
              <Image
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80"
                alt="Modern luxury clinic interior"
                width={640}
                height={720}
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-8 -right-6 z-20 glass rounded-2xl p-5 shadow-[0_20px_40px_rgba(0,71,141,0.12)] hidden lg:block"
            >
              <div className="grid grid-cols-2 gap-4">
                {stats.slice(0, 2).map((s) => (
                  <CountUp key={s.label} {...s} />
                ))}
              </div>
            </motion.div>
          </FadeIn>

          {/* Text side */}
          <FadeIn direction="right" delay={0.15}>
            <span className="chip-peace mb-5 inline-flex">Our Mission</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#00478d] mb-6 leading-tight">
              Beyond treatment,
              <br />
              we provide{" "}
              <span className="text-[#00523b] italic font-light">
                tranquility.
              </span>
            </h2>
            <p className="text-lg text-[#424752] leading-relaxed mb-5">
              Our mission is to redefine the clinical experience by harmonizing
              the most advanced medical technologies with a sanctuary-like
              environment. We believe healing begins the moment you step through
              our doors.
            </p>
            <p className="text-lg text-[#424752] leading-relaxed mb-10">
              At The Ethereal Clinic, every patient journey is bespoke. We
              prioritize time, empathy, and evidence-based protocols to ensure
              your path to wellness is as seamless as it is effective.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                {
                  title: "Modern Ethos",
                  body: "Rejecting the sterile for the serene.",
                },
                {
                  title: "Elite Medical",
                  body: "Board-certified specialists only.",
                },
                {
                  title: "Patient-First",
                  body: "Every decision centered on your wellbeing.",
                },
                {
                  title: "Innovation",
                  body: "AI-assisted diagnostics and 3D imaging.",
                },
              ].map(({ title, body }) => (
                <div key={title}>
                  <h4 className="text-[#00478d] font-bold text-base mb-1 font-manrope">
                    {title}
                  </h4>
                  <p className="text-sm text-[#424752]">{body}</p>
                </div>
              ))}
            </div>

            {/* Stats row (mobile fallback) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#e7e8e9] lg:hidden">
              {stats.map((s) => (
                <CountUp key={s.label} {...s} />
              ))}
            </div>

            {/* Stats row desktop (additional 2) */}
            <div className="hidden lg:grid grid-cols-2 gap-6 pt-8 border-t border-[#e7e8e9]">
              {stats.slice(2).map((s) => (
                <CountUp key={s.label} {...s} />
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
