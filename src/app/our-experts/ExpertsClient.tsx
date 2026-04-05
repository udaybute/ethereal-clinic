"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Award, BookOpen, ArrowRight } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/MotionWrapper";

const leadership = [
  {
    name: "Dr. Eleanor Whitfield",
    title: "Chief Medical Officer",
    specialty: "Internal Medicine & Longevity",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=600&q=80",
    bio: "A pioneer in precision medicine with over 25 years of clinical leadership. Dr. Whitfield trained at Johns Hopkins and Harvard Medical School, and has published extensively on integrative care protocols.",
    awards: ["Top Doctor 2023", "Excellence in Medicine", "Research Pioneer"],
    education: "Harvard Medical School, Johns Hopkins",
  },
  {
    name: "Dr. Samuel Torres",
    title: "Head of Cardiology",
    specialty: "Interventional Cardiology",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80",
    bio: "Leading interventional cardiologist known for pioneering minimally invasive procedures. Former director at Stanford Cardiovascular Institute with a passion for patient-centered innovation.",
    awards: ["Best Cardiologist 2024", "Innovation in Care", "Teaching Excellence"],
    education: "Stanford University, UCSF",
  },
];

const specialists = [
  {
    name: "Dr. Amelia Carter",
    specialty: "Cardiology",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    rating: 4.9,
    years: 15,
  },
  {
    name: "Dr. James Okafor",
    specialty: "Neurology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    rating: 4.8,
    years: 12,
  },
  {
    name: "Dr. Priya Nair",
    specialty: "Primary Care",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    rating: 5.0,
    years: 18,
  },
  {
    name: "Dr. Marcus Webb",
    specialty: "Orthopedics",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80",
    rating: 4.9,
    years: 14,
  },
  {
    name: "Dr. Sophia Chen",
    specialty: "Integrative Medicine",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&q=80",
    rating: 4.9,
    years: 20,
  },
  {
    name: "Dr. Kwame Asante",
    specialty: "Pediatrics",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    rating: 4.8,
    years: 16,
  },
  {
    name: "Dr. Anya Petrov",
    specialty: "Neurology",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    rating: 4.9,
    years: 11,
  },
  {
    name: "Dr. Rafael Diaz",
    specialty: "Cardiology",
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&q=80",
    rating: 4.7,
    years: 9,
  },
];

export default function ExpertsClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-[#f3f4f5] to-[#f8f9fa] overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full opacity-25 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(166,199,255,0.5) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <span className="chip-peace mb-4 inline-flex">Meet the Team</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#00478d] mb-5 font-manrope">
              Elite Clinical Experts
            </h1>
            <p className="text-lg text-[#424752] max-w-2xl mx-auto leading-relaxed mb-10">
              Recruited from the world&apos;s leading medical institutions, our
              specialists bring unmatched expertise and genuine compassion to
              every patient interaction.
            </p>

            {/* Mission stats */}
            <div className="flex flex-wrap justify-center gap-10">
              {[
                { value: "120+", label: "Board-Certified Doctors" },
                { value: "25+", label: "Medical Specialties" },
                { value: "98%", label: "Patient Satisfaction" },
                { value: "15K+", label: "Patients Annually" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-3xl font-extrabold text-[#00478d] font-manrope">
                    {value}
                  </p>
                  <p className="text-sm text-[#424752]">{label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 px-6 lg:px-8 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-12">
            <span className="chip-peace mb-3 inline-flex">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#00478d] font-manrope">
              Clinical Leadership
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {leadership.map((leader) => (
              <FadeIn key={leader.name}>
                <div className="bg-white rounded-[2rem] overflow-hidden border border-[#e7e8e9] hover:shadow-[0_20px_60px_rgba(0,71,141,0.08)] transition-shadow flex flex-col md:flex-row">
                  <div className="relative w-full md:w-48 h-56 md:h-auto shrink-0">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#416371] mb-1">
                        {leader.title}
                      </p>
                      <h3 className="text-xl font-bold text-[#191c1d] mb-1 font-manrope">
                        {leader.name}
                      </h3>
                      <div className="chip-peace mb-4 inline-flex">{leader.specialty}</div>
                      <p className="text-sm text-[#424752] leading-relaxed mb-4">
                        {leader.bio}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs text-[#424752]">
                        <BookOpen size={13} className="text-[#00478d]" />
                        <span>{leader.education}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {leader.awards.map((award) => (
                          <span
                            key={award}
                            className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#d6e3ff]/60 text-[#00478d] px-2.5 py-1 rounded-full"
                          >
                            <Award size={10} /> {award}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists Grid */}
      <section className="py-20 px-6 lg:px-8 bg-[#f3f4f5]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="flex justify-between items-end mb-12">
            <div>
              <span className="chip-peace mb-3 inline-flex">Specialists</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#00478d] font-manrope">
                Our Specialists
              </h2>
            </div>
            <Link
              href="/find-a-doctor"
              className="group hidden md:flex items-center gap-2 text-[#00478d] font-bold text-sm"
            >
              View All Doctors{" "}
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </FadeIn>

          <Stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {specialists.map((doc) => (
              <StaggerItem key={doc.name}>
                <div className="bg-white rounded-[1.5rem] overflow-hidden border border-[#e7e8e9] hover:shadow-[0_15px_40px_rgba(0,71,141,0.08)] hover:-translate-y-1 transition-all duration-300">
                  <div className="relative w-full h-52 overflow-hidden">
                    <Image
                      src={doc.image}
                      alt={doc.name}
                      fill
                      className="object-cover object-top"
                      loading="lazy"
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur px-2 py-1 rounded-full shadow">
                      <Star size={11} className="text-[#00478d] fill-[#00478d]" />
                      <span className="text-[11px] font-bold text-[#00478d]">
                        {doc.rating}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#191c1d] text-sm mb-0.5 font-manrope">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-[#416371] mb-3">{doc.specialty}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-[#727783]">
                        {doc.years} yrs experience
                      </span>
                      <Link
                        href="/book-appointment"
                        className="text-[10px] font-bold text-[#00478d] hover:underline"
                      >
                        Book →
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 text-center md:hidden">
            <Link
              href="/find-a-doctor"
              className="inline-flex items-center gap-2 text-[#00478d] font-bold text-sm"
            >
              View All Doctors <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#00478d] to-[#005eb8] py-16 px-6 lg:px-8 text-center">
        <FadeIn>
          <h2 className="text-3xl font-extrabold text-white mb-4 font-manrope">
            Connect with an expert today
          </h2>
          <p className="text-[#d6e3ff] mb-8 max-w-xl mx-auto">
            Our booking team will match you with the right specialist within 24
            hours of your request.
          </p>
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-2 bg-white text-[#00478d] px-10 py-4 rounded-2xl font-bold text-base hover:shadow-2xl hover:-translate-y-1 transition-all"
          >
            Book Your Consultation <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
