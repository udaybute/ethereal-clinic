"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Microscope,
  Zap,
  Brain,
  Bone,
  Baby,
  Eye,
  Activity,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/MotionWrapper";

const serviceCategories = [
  {
    id: "primary-care",
    icon: Heart,
    color: "primary",
    title: "Advanced Primary Care",
    tagline: "Your health, comprehensively managed.",
    description:
      "Proactive health tracking and longevity-focused family medicine. Our primary care physicians take a whole-person approach, building long-term relationships and personalized wellness plans.",
    features: [
      "Annual Longevity & Genomic Screening",
      "24/7 Digital Concierge Access",
      "Personalized Nutrition Planning",
      "Chronic Disease Management",
      "Preventive Medicine Programs",
      "Mental Health Integration",
    ],
    image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=80",
  },
  {
    id: "specialized",
    icon: Microscope,
    color: "tertiary",
    title: "Integrative Specialties",
    tagline: "Precision diagnostics. Evidence-based care.",
    description:
      "Specialized cardiology, neurology, and orthopedics under one extraordinary roof. Our specialists collaborate across disciplines to deliver comprehensive, coordinated care.",
    features: [
      "Non-Invasive Cardiac Diagnostics",
      "3D Neurological Imaging",
      "Elite Sports Medicine & Rehab",
      "Minimally Invasive Surgery",
      "Endocrinology & Metabolism",
      "Rheumatology & Immunology",
    ],
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
  },
  {
    id: "urgent-care",
    icon: Zap,
    color: "secondary",
    title: "Immediate Response",
    tagline: "Zero wait. Maximum precision.",
    description:
      "Round-the-clock emergency stabilization in a serene, state-of-the-art clinical setting. Our urgent care team is equipped to handle everything from acute injuries to complex presentations.",
    features: [
      "On-site Advanced Imaging (CT, MRI)",
      "Rapid Trauma Assessment",
      "Surgical Consultation On-Demand",
      "Pediatric Emergency Care",
      "Toxicology & Poison Control",
      "24/7 Specialist On-Call",
    ],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80",
  },
  {
    id: "neurology",
    icon: Brain,
    color: "primary",
    title: "Neuroscience Center",
    tagline: "Advanced care for the most complex organ.",
    description:
      "Expert neurological diagnostics and treatment for disorders of the brain, spinal cord, and nervous system, supported by the latest imaging and neuromodulation technologies.",
    features: [
      "Advanced EEG & EMG Studies",
      "Movement Disorder Treatment",
      "Stroke Prevention & Recovery",
      "Memory & Cognitive Clinics",
      "Headache & Pain Management",
      "Neurorehabilitation Programs",
    ],
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80",
  },
  {
    id: "orthopedics",
    icon: Bone,
    color: "tertiary",
    title: "Orthopedics & Sports Medicine",
    tagline: "Moving you toward your best life.",
    description:
      "Comprehensive musculoskeletal care from sports injuries to complex joint replacements, with minimal recovery times and maximum functional outcomes.",
    features: [
      "Robotic-Assisted Joint Replacement",
      "Arthroscopic Surgery",
      "Sports Performance Medicine",
      "Spine & Disc Care",
      "Physical & Occupational Therapy",
      "Biologics & Regenerative Medicine",
    ],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
  },
  {
    id: "pediatrics",
    icon: Baby,
    color: "secondary",
    title: "Children's Pavilion",
    tagline: "Growing up, beautifully cared for.",
    description:
      "Compassionate, family-centered care for newborns through adolescents in a dedicated, welcoming environment designed to ease anxiety and foster trust.",
    features: [
      "Newborn & Developmental Care",
      "Comprehensive Vaccination Programs",
      "Pediatric Behavioral Health",
      "Adolescent Medicine",
      "Allergy & Immunology",
      "Family Education Programs",
    ],
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80",
  },
];

const colorMap = {
  primary: {
    bg: "bg-[#d6e3ff]/50",
    icon: "text-[#00478d]",
    accent: "bg-[#00478d]",
    light: "bg-[#d6e3ff]/30",
    checkmark: "text-[#00478d]",
    chip: "bg-[#d6e3ff] text-[#00478d]",
  },
  secondary: {
    bg: "bg-[#c4e8f8]/50",
    icon: "text-[#416371]",
    accent: "bg-[#416371]",
    light: "bg-[#c4e8f8]/30",
    checkmark: "text-[#416371]",
    chip: "bg-[#c4e8f8] text-[#416371]",
  },
  tertiary: {
    bg: "bg-[#9df4ce]/40",
    icon: "text-[#00523b]",
    accent: "bg-[#00523b]",
    light: "bg-[#9df4ce]/20",
    checkmark: "text-[#00523b]",
    chip: "bg-[#9df4ce] text-[#00523b]",
  },
};

export default function ServicesClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#f3f4f5] to-[#f8f9fa] overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-96 h-96 opacity-30 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(166,199,255,0.5) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <FadeIn className="max-w-3xl">
            <span className="chip-peace mb-4 inline-flex">Our Services</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#00478d] mb-5 font-manrope leading-tight">
              Precision Services,
              <br />
              <span className="text-[#416371] italic font-light">
                expertly delivered.
              </span>
            </h1>
            <p className="text-lg text-[#424752] leading-relaxed max-w-xl">
              From routine wellness to advanced interventions — our full spectrum
              of medical services is designed around one thing: you.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="sticky top-16 z-30 bg-white/90 backdrop-blur-xl border-b border-[#e7e8e9] shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {serviceCategories.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 rounded-full text-xs font-bold text-[#424752] hover:text-[#00478d] hover:bg-[#d6e3ff]/40 transition-all whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service Sections */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col gap-24">
          {serviceCategories.map((service, i) => {
            const colors = colorMap[service.color as keyof typeof colorMap];
            const Icon = service.icon;
            const isEven = i % 2 === 0;

            return (
              <section key={service.id} id={service.id}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    isEven ? "" : "lg:grid-flow-col-dense"
                  }`}
                >
                  {/* Image */}
                  <FadeIn
                    direction={isEven ? "left" : "right"}
                    className={isEven ? "" : "lg:col-start-2"}
                  >
                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,71,141,0.10)] aspect-[4/3]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-tr ${
                          isEven ? "from-[#00478d]/15" : "from-[#00523b]/10"
                        } to-transparent`}
                      />
                      {/* Icon badge */}
                      <div
                        className={`absolute bottom-5 ${isEven ? "right-5" : "left-5"} ${colors.bg} backdrop-blur-md rounded-2xl p-4 shadow-lg`}
                      >
                        <Icon size={28} className={colors.icon} />
                      </div>
                    </div>
                  </FadeIn>

                  {/* Text */}
                  <FadeIn
                    direction={isEven ? "right" : "left"}
                    delay={0.1}
                    className={isEven ? "" : "lg:col-start-1 lg:row-start-1"}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${colors.chip} mb-4 inline-block`}
                    >
                      {service.tagline}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#00478d] mb-4 font-manrope">
                      {service.title}
                    </h2>
                    <p className="text-[#424752] leading-relaxed mb-8 text-base">
                      {service.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-[#424752]">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="8" r="7" className={`fill-current ${colors.bg}`} />
                            <path
                              d="M5 8L7 10L11 6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={`stroke-current ${colors.checkmark}`}
                            />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/book-appointment"
                      className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
                    >
                      Book This Service
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </FadeIn>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#00478d] to-[#005eb8] py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 font-manrope">
              Ready to experience our care?
            </h2>
            <p className="text-[#d6e3ff] mb-8 text-lg">
              Schedule your consultation today. Our team will guide you to the
              right specialist and service for your needs.
            </p>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 bg-white text-[#00478d] px-10 py-4 rounded-2xl font-bold text-base hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              Book Your Appointment <ChevronRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
