"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Tag, ArrowRight, Search } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/MotionWrapper";

const categories = [
  "All",
  "Cardiology",
  "Nutrition",
  "Mental Health",
  "Orthopedics",
  "Preventive Care",
  "Neurology",
  "Wellness",
];

const articles = [
  {
    id: 1,
    title: "The Science of Heart Rate Variability: Your Nervous System's Report Card",
    excerpt:
      "HRV has emerged as one of the most powerful biomarkers for overall health and resilience. Our cardiologists explain what it means and how to optimize yours.",
    category: "Cardiology",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80",
    author: "Dr. Amelia Carter",
    featured: true,
  },
  {
    id: 2,
    title: "Anti-Inflammatory Eating: A Nutritional Blueprint for Longevity",
    excerpt:
      "Chronic inflammation is the root of most modern diseases. Our nutrition team shares the evidence-based dietary principles that truly make a difference.",
    category: "Nutrition",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    author: "Dr. Priya Nair",
    featured: true,
  },
  {
    id: 3,
    title: "Sleep Architecture: Why 8 Hours Isn't Always Enough",
    excerpt:
      "The quality of your sleep cycles matters as much as duration. Learn how to optimize your sleep architecture for peak cognitive performance and recovery.",
    category: "Wellness",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&q=80",
    author: "Dr. James Okafor",
    featured: false,
  },
  {
    id: 4,
    title: "The Mind-Body Connection: How Stress Manifests as Physical Illness",
    excerpt:
      "Psychosomatic medicine reveals the profound ways emotional states directly influence physical health outcomes. Understanding this can transform your approach to wellness.",
    category: "Mental Health",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&q=80",
    author: "Dr. Sophia Chen",
    featured: false,
  },
  {
    id: 5,
    title: "Regenerative Medicine: The Future of Joint Care Without Surgery",
    excerpt:
      "PRP therapy, stem cell treatments, and exosome therapy are reshaping how we treat chronic joint pain. Here's what the current evidence actually shows.",
    category: "Orthopedics",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    author: "Dr. Marcus Webb",
    featured: false,
  },
  {
    id: 6,
    title: "Preventive Screenings: What You Need and When to Get Them",
    excerpt:
      "A comprehensive guide to age-appropriate health screenings that can detect conditions before symptoms appear — the most effective form of healthcare.",
    category: "Preventive Care",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
    author: "Dr. Priya Nair",
    featured: false,
  },
  {
    id: 7,
    title: "Neuroplasticity: How to Rewire Your Brain for Resilience",
    excerpt:
      "Modern neuroscience confirms the brain's remarkable ability to change throughout life. Learn the evidence-based practices that promote neural growth and mental agility.",
    category: "Neurology",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80",
    author: "Dr. James Okafor",
    featured: false,
  },
  {
    id: 8,
    title: "Movement as Medicine: The Optimal Exercise Protocol for Every Age",
    excerpt:
      "Exercise is the single most powerful intervention for longevity. Our sports medicine team breaks down the science of how to move for maximum health outcomes.",
    category: "Wellness",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80",
    author: "Dr. Marcus Webb",
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  Cardiology: "bg-[#d6e3ff] text-[#00478d]",
  Nutrition: "bg-[#9df4ce] text-[#00523b]",
  Wellness: "bg-[#9df4ce] text-[#00523b]",
  "Mental Health": "bg-[#c4e8f8] text-[#416371]",
  Orthopedics: "bg-[#d6e3ff] text-[#00478d]",
  "Preventive Care": "bg-[#9df4ce] text-[#00523b]",
  Neurology: "bg-[#c4e8f8] text-[#416371]",
};

export default function HealthTipsClient() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = articles.filter((a) => a.featured);
  const filtered = articles
    .filter((a) => !a.featured)
    .filter((a) => {
      const matchesSearch =
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === "All" || a.category === activeCategory;
      return matchesSearch && matchesCat;
    });

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[#00478d] to-[#005eb8] relative overflow-hidden">
        <div
          aria-hidden
          className="absolute right-0 top-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #a9c7ff 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-10">
            <span className="chip-peace mb-4 inline-flex">Knowledge Center</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 font-manrope">
              Health Tips & Insights
            </h1>
            <p className="text-[#d6e3ff] text-lg max-w-2xl mx-auto">
              Evidence-based health advice from our team of specialists. Stay
              informed, stay well.
            </p>
          </FadeIn>

          {/* Search */}
          <FadeIn delay={0.15} className="max-w-xl mx-auto">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727783]"
              />
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-[#191c1d] placeholder-[#727783] text-base outline-none shadow-xl focus:ring-2 focus:ring-[#00478d]/30 transition"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 lg:px-8 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto">
          {/* Featured */}
          {search === "" && activeCategory === "All" && (
            <div className="mb-16">
              <FadeIn className="mb-8">
                <span className="chip-peace mb-3 inline-flex">Featured</span>
                <h2 className="text-2xl font-extrabold text-[#00478d] font-manrope">
                  Editor&apos;s Picks
                </h2>
              </FadeIn>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((a) => (
                  <FadeIn key={a.id}>
                    <div className="group bg-white rounded-[2rem] overflow-hidden border border-[#e7e8e9] hover:shadow-[0_20px_60px_rgba(0,71,141,0.08)] hover:-translate-y-1 transition-all duration-300">
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={a.image}
                          alt={a.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute top-4 left-4">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${
                              categoryColors[a.category] || "bg-[#d6e3ff] text-[#00478d]"
                            }`}
                          >
                            {a.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-7">
                        <h3 className="text-xl font-bold text-[#191c1d] mb-3 font-manrope leading-snug">
                          {a.title}
                        </h3>
                        <p className="text-sm text-[#424752] leading-relaxed mb-5">
                          {a.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-[#727783]">
                            <span className="font-medium text-[#416371]">{a.author}</span>
                            <span className="flex items-center gap-1">
                              <Clock size={11} /> {a.readTime} read
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-xs font-bold text-[#00478d] group-hover:gap-2 transition-all">
                            Read <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

          {/* Category filters */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === c
                    ? "bg-[#00478d] text-white shadow"
                    : "bg-white text-[#424752] border border-[#e7e8e9] hover:bg-[#d6e3ff]/40 hover:text-[#00478d]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Articles grid */}
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <StaggerItem key={a.id}>
                <div className="group bg-white rounded-[2rem] overflow-hidden border border-[#e7e8e9] hover:shadow-[0_15px_40px_rgba(0,71,141,0.07)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                  <div className="relative h-44 overflow-hidden shrink-0">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                          categoryColors[a.category] || "bg-[#d6e3ff] text-[#00478d]"
                        }`}
                      >
                        {a.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-[#191c1d] mb-2.5 font-manrope leading-snug">
                      {a.title}
                    </h3>
                    <p className="text-sm text-[#424752] leading-relaxed mb-4 flex-1">
                      {a.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#f3f4f5]">
                      <div className="flex items-center gap-2 text-xs text-[#727783]">
                        <span className="text-[#416371] font-medium">{a.author}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock size={10} /> {a.readTime}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#00478d]">
                        Read →
                      </span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-[#727783]">
              <p className="text-lg font-medium">No articles found.</p>
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="mt-3 text-[#00478d] font-semibold hover:underline text-sm"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-6 lg:px-8 bg-[#f3f4f5]">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <span className="chip-peace mb-4 inline-flex">Newsletter</span>
            <h2 className="text-3xl font-extrabold text-[#00478d] mb-4 font-manrope">
              Stay in the know
            </h2>
            <p className="text-[#424752] mb-8">
              Get expert health insights delivered to your inbox bi-weekly. No
              spam, just science.
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-5 py-3.5 rounded-xl bg-white border border-[#e7e8e9] text-sm outline-none focus:border-[#00478d] focus:ring-2 focus:ring-[#00478d]/20 transition placeholder-[#c2c6d4]"
              />
              <button className="bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-6 py-3.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shrink-0">
                Subscribe
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
