"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, ShieldCheck, Star, BadgeCheck, Zap } from "lucide-react";
import heroimage from "../../../public/images/hero/hero-image.svg";
const trustBadges = [
  { icon: ShieldCheck, label: "Board Certified 2024" },
  { icon: Star, label: "Top-Rated Clinic" },
  { icon: BadgeCheck, label: "HIPAA Compliant" },
  { icon: Zap, label: "Elite Medical Partner" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#f8f9fa] via-[#f3f4f5] to-[#f8f9fa] pt-20">
      {/* Background orbs */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[60vw] h-[60vh] rounded-full opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(166, 199, 255, 0.4) 0%, transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[40vw] h-[40vh] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(157, 244, 206, 0.4) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="chip-peace mb-6 inline-flex">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00523b] animate-pulse" />
                Now Accepting New Patients
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#00478d] leading-[1.08] tracking-tight mb-6"
            >
              Your health,{" "}
              <span className="text-[#416371] italic font-light">
                refined.
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg md:text-xl text-[#424752] leading-relaxed max-w-lg mb-10"
            >
              Experience a new standard of healthcare where world-class medical
              expertise meets the tranquility of a premium wellness retreat.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/book-appointment"
                className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-8 py-4 rounded-xl font-bold text-base hover:shadow-xl hover:shadow-[#00478d]/20 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
              >
                Book an Appointment
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <button className="group inline-flex items-center gap-2.5 text-[#00478d] font-bold px-6 py-4 glass rounded-xl hover:bg-white/90 transition-all">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00478d] to-[#005eb8] flex items-center justify-center">
                  <Play size={13} fill="white" className="text-white ml-0.5" />
                </div>
                Watch Our Story
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-[#e7e8e9]"
            >
              {[
                { value: "15K+", label: "Patients Served" },
                { value: "4.9", label: "Patient Rating" },
                { value: "120+", label: "Expert Doctors" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-extrabold text-[#00478d] font-manrope">
                    {value}
                  </p>
                  <p className="text-xs text-[#424752] font-medium">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Ambient blurs */}
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-[#d6e3ff]/40 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-[#9df4ce]/30 blur-[60px] pointer-events-none" />

            {/* Main image card */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,71,141,0.15)]">
              <Image
                src={heroimage}
                alt="Professional doctors in modern clinical setting"
                width={600}
                height={720}
                className="w-full aspect-[5/6] object-cover"
                priority
              />
              {/* Overlay gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#00478d]/10 to-transparent" />
            </div>

            {/* Floating rating card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute -bottom-6 -left-8 z-20 glass rounded-2xl px-5 py-4 shadow-[0_20px_40px_rgba(0,71,141,0.12)]"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#00523b]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#424752]">
                  Patient Rating
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[#00478d] font-manrope">
                4.9
                <span className="text-base font-medium text-[#424752]">/5.0</span>
              </div>
              <p className="text-[10px] text-[#416371] mt-0.5">
                Based on 2,500+ verified visits
              </p>
            </motion.div>

            {/* Floating availability chip */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute top-8 -left-6 z-20 glass rounded-xl px-4 py-2.5 shadow-ambient flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-[#00523b] animate-pulse" />
              <span className="text-xs font-semibold text-[#191c1d]">
                Available Today
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-20 pt-10 border-t border-[#e7e8e9]"
        >
          <p className="text-center text-[10px] font-bold uppercase tracking-widest text-[#727783] mb-6">
            Our Standards of Excellence
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-[#00478d] font-manrope font-bold text-sm"
              >
                <Icon size={16} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
