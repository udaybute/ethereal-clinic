"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Star, MapPin, Clock, ChevronRight, Filter } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/MotionWrapper";

const specialties = [
  "All Specialties",
  "Primary Care",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Integrative Medicine",
  "Urgent Care",
];

const doctors = [
  {
    name: "Dr. Amelia Carter",
    specialty: "Cardiology",
    rating: 4.9,
    reviews: 312,
    location: "Main Campus",
    availability: "Available Today",
    availableColor: true,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    bio: "Board-certified cardiologist with 15 years of experience in interventional cardiology and heart failure management.",
    languages: ["English", "Spanish"],
  },
  {
    name: "Dr. James Okafor",
    specialty: "Neurology",
    rating: 4.8,
    reviews: 245,
    location: "West Wing",
    availability: "Next: Tomorrow",
    availableColor: false,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    bio: "Leading neurologist specializing in movement disorders, stroke recovery, and cognitive neurology.",
    languages: ["English", "French"],
  },
  {
    name: "Dr. Priya Nair",
    specialty: "Primary Care",
    rating: 5.0,
    reviews: 428,
    location: "Main Campus",
    availability: "Available Today",
    availableColor: true,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    bio: "Holistic primary care physician focused on preventive medicine, women's health, and long-term wellness planning.",
    languages: ["English", "Hindi", "Tamil"],
  },
  {
    name: "Dr. Marcus Webb",
    specialty: "Orthopedics",
    rating: 4.9,
    reviews: 187,
    location: "Sports Medicine Wing",
    availability: "Available Today",
    availableColor: true,
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80",
    bio: "Orthopedic surgeon with expertise in minimally invasive joint reconstruction and sports injury rehabilitation.",
    languages: ["English"],
  },
  {
    name: "Dr. Sophia Chen",
    specialty: "Integrative Medicine",
    rating: 4.9,
    reviews: 203,
    location: "Wellness Center",
    availability: "Next: Mon",
    availableColor: false,
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&q=80",
    bio: "Pioneer in integrative oncology and mind-body medicine, bridging conventional and holistic therapeutic approaches.",
    languages: ["English", "Mandarin"],
  },
  {
    name: "Dr. Kwame Asante",
    specialty: "Pediatrics",
    rating: 4.8,
    reviews: 356,
    location: "Children's Pavilion",
    availability: "Available Today",
    availableColor: true,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    bio: "Pediatric specialist with deep expertise in developmental medicine, childhood immunology, and family-centered care.",
    languages: ["English", "Twi"],
  },
];

export default function FindDoctorClient() {
  const [search, setSearch] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState("All Specialties");

  const filtered = doctors.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase());
    const matchesSpecialty =
      activeSpecialty === "All Specialties" ||
      d.specialty === activeSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 bg-gradient-to-br from-[#00478d] to-[#005eb8] overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle, #a9c7ff 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-10">
            <span className="chip-peace mb-4 inline-flex">Our Doctors</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 font-manrope">
              Find Your Doctor
            </h1>
            <p className="text-[#d6e3ff] text-lg max-w-2xl mx-auto">
              Browse our network of board-certified specialists, all committed
              to delivering exceptional, compassionate care.
            </p>
          </FadeIn>

          {/* Search bar */}
          <FadeIn delay={0.15} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783]"
              />
              <input
                type="text"
                placeholder="Search by name or specialty…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-[#191c1d] placeholder-[#727783] text-base outline-none shadow-[0_20px_40px_rgba(0,71,141,0.2)] focus:ring-2 focus:ring-[#00478d]/30 transition"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6 lg:px-8 bg-[#f8f9fa] min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Specialty filters */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            <Filter size={15} className="text-[#727783]" />
            {specialties.map((s) => (
              <button
                key={s}
                onClick={() => setActiveSpecialty(s)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeSpecialty === s
                    ? "bg-[#00478d] text-white shadow-lg"
                    : "bg-white text-[#424752] hover:bg-[#d6e3ff]/50 border border-[#e7e8e9]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm text-[#727783] mb-6">
            Showing <strong className="text-[#191c1d]">{filtered.length}</strong>{" "}
            doctor{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Cards */}
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((doc) => (
              <StaggerItem key={doc.name}>
                <div className="bg-white rounded-3xl overflow-hidden border border-[#e7e8e9] hover:shadow-[0_20px_60px_rgba(0,71,141,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  {/* Image */}
                  <div className="relative w-full h-52 overflow-hidden">
                    <Image
                      src={doc.image}
                      alt={doc.name}
                      fill
                      className="object-cover"
                      loading="lazy"
                    />
                    {/* Specialty chip */}
                    <div className="absolute top-3 left-3 chip-peace">{doc.specialty}</div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-[#191c1d] text-lg font-manrope">
                          {doc.name}
                        </h3>
                        <p className="text-sm text-[#416371]">{doc.specialty}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-[#d6e3ff]/50 px-2 py-1 rounded-lg">
                        <Star size={12} className="text-[#00478d] fill-[#00478d]" />
                        <span className="text-xs font-bold text-[#00478d]">
                          {doc.rating}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#424752] leading-relaxed mb-4 flex-1">
                      {doc.bio}
                    </p>

                    <div className="flex flex-col gap-2 mb-5 text-xs text-[#424752]">
                      <div className="flex items-center gap-2">
                        <MapPin size={12} className="text-[#00478d]" />
                        {doc.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={12} className={doc.availableColor ? "text-[#00523b]" : "text-[#416371]"} />
                        <span className={doc.availableColor ? "text-[#00523b] font-semibold" : "text-[#424752]"}>
                          {doc.availability}
                        </span>
                      </div>
                    </div>

                    <Link
                      href="/book-appointment"
                      className="w-full text-center bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white py-3 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity"
                    >
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24 text-[#727783]"
            >
              <p className="text-lg font-medium">No doctors found matching your search.</p>
              <button
                onClick={() => { setSearch(""); setActiveSpecialty("All Specialties"); }}
                className="mt-4 text-[#00478d] font-semibold hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
