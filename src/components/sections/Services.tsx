/**
 * Services.tsx — Premium Services Showcase
 * Ethereal Clinic · Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
 *
 * ─── ARCHITECTURE ────────────────────────────────────────────────────────────────
 *  Layout:   Tabbed category filter + asymmetric card grid (hero card + regular grid)
 *  Motion:   Framer Motion layout animations for filter transitions, scroll-triggered
 *            entrance, hover states, icon micro-interactions
 *  a11y:     ARIA roles on filter tabs, card focus states, keyboard nav
 *  Perf:     useReducedMotion, will-change only on animated elements
 * ────────────────────────────────────────────────────────────────────────────────
 */

"use client";

import { useState, useRef, useId } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  Heart,
  Microscope,
  Zap,
  Brain,
  Bone,
  Baby,
  ArrowRight,
  CheckCircle2,
  Calendar,
  ChevronRight,
} from "lucide-react";

/* ═══════════════════════ DESIGN TOKENS ════════════════════════ */
const C = {
  navy:     "#021d3d",
  blue:     "#0057b8",
  blueDark: "#004292",
  teal:     "#0097a7",
  surface:  "#f4f8fd",
  white:    "#ffffff",
  muted:    "#425674",
  hint:     "#8899b4",
  border:   "rgba(2,29,61,0.09)",
} as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* ═══════════════════════ TYPES ════════════════════════════════ */
type CategoryId = "all" | "primary" | "specialist" | "urgent" | "paediatric";

interface ServiceFeature {
  label: string;
}

interface Service {
  id: string;
  icon: React.ElementType;
  category: Exclude<CategoryId, "all">;
  title: string;
  description: string;
  features: ServiceFeature[];
  href: string;
  bookHref: string;
  /** Unique accent for each specialty — drives icon bg, border, tag colors */
  accent: {
    primary:   string;   // main color
    bg:        string;   // very light tint
    border:    string;   // subtle border
    tag:       string;   // feature tag bg
    tagText:   string;   // feature tag text
  };
  /** If true — renders as hero card spanning full width on md+ */
  featured?: boolean;
}

/* ═══════════════════════ DATA ═════════════════════════════════ */
const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all",        label: "All Services"   },
  { id: "primary",    label: "Primary Care"   },
  { id: "specialist", label: "Specialists"    },
  { id: "urgent",     label: "Urgent & Emergency" },
  { id: "paediatric", label: "Paediatrics"   },
];

const SERVICES: Service[] = [
  {
    id: "primary-care",
    icon: Heart,
    category: "primary",
    title: "Primary Care",
    description:
      "Comprehensive health management built around prevention and longevity — personalised wellness plans for you and your entire family, with a dedicated concierge physician.",
    features: [
      { label: "Annual Longevity Screening" },
      { label: "24/7 Digital Concierge" },
    ],
    href:     "/services#primary-care",
    bookHref: "/book-appointment?service=primary-care",
    featured: true,
    accent: {
      primary: C.blue,
      bg:      `${C.blue}0D`,
      border:  `${C.blue}28`,
      tag:     `${C.blue}12`,
      tagText: C.blue,
    },
  },
  {
    id: "specialized",
    icon: Microscope,
    category: "specialist",
    title: "Specialized Treatments",
    description:
      "Advanced diagnostic capabilities and specialist intervention in cardiology, neurology, and integrative medicine.",
    features: [
      { label: "Non-Invasive Diagnostics" },
      { label: "Elite Sports Medicine" },
    ],
    href:     "/services#specialized",
    bookHref: "/book-appointment?service=specialized",
    accent: {
      primary: C.teal,
      bg:      `${C.teal}0D`,
      border:  `${C.teal}28`,
      tag:     `${C.teal}12`,
      tagText: C.teal,
    },
  },
  {
    id: "urgent-care",
    icon: Zap,
    category: "urgent",
    title: "Urgent Care",
    description:
      "Rapid, high-quality care for non-life-threatening emergencies — no excessive wait, no compromise on quality.",
    features: [
      { label: "On-site Advanced Imaging" },
      { label: "Surgical Consultations" },
    ],
    href:     "/services#urgent-care",
    bookHref: "/book-appointment?service=urgent-care",
    accent: {
      primary: "#dc2626",
      bg:      "rgba(220,38,38,0.07)",
      border:  "rgba(220,38,38,0.22)",
      tag:     "rgba(220,38,38,0.10)",
      tagText: "#b91c1c",
    },
  },
  {
    id: "neurology",
    icon: Brain,
    category: "specialist",
    title: "Neurology",
    description:
      "Expert neurological diagnostics and treatment for disorders of the brain, spinal cord, and nervous system.",
    features: [
      { label: "3D Brain Imaging" },
      { label: "Neuro Rehabilitation" },
    ],
    href:     "/services#neurology",
    bookHref: "/book-appointment?service=neurology",
    accent: {
      primary: "#7c3aed",
      bg:      "rgba(124,58,237,0.07)",
      border:  "rgba(124,58,237,0.22)",
      tag:     "rgba(124,58,237,0.10)",
      tagText: "#6d28d9",
    },
  },
  {
    id: "orthopedics",
    icon: Bone,
    category: "specialist",
    title: "Orthopedics",
    description:
      "Comprehensive musculoskeletal care — from sports injuries to joint replacements — with minimal recovery times.",
    features: [
      { label: "Minimally Invasive Surgery" },
      { label: "Physical Therapy" },
    ],
    href:     "/services#orthopedics",
    bookHref: "/book-appointment?service=orthopedics",
    accent: {
      primary: "#ea580c",
      bg:      "rgba(234,88,12,0.07)",
      border:  "rgba(234,88,12,0.22)",
      tag:     "rgba(234,88,12,0.10)",
      tagText: "#c2410c",
    },
  },
  {
    id: "pediatrics",
    icon: Baby,
    category: "paediatric",
    title: "Paediatrics",
    description:
      "Compassionate care for newborns through teenagers in a welcoming, child-friendly environment with specialist paediatric teams.",
    features: [
      { label: "Developmental Screening" },
      { label: "Vaccination Programs" },
    ],
    href:     "/services#pediatrics",
    bookHref: "/book-appointment?service=pediatrics",
    accent: {
      primary: "#059669",
      bg:      "rgba(5,150,105,0.07)",
      border:  "rgba(5,150,105,0.22)",
      tag:     "rgba(5,150,105,0.10)",
      tagText: "#047857",
    },
  },
];

/* ═══════════════════════ ANIMATION VARIANTS ═══════════════════ */
const sectionHeaderVariants: Variants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0,
    transition: { duration: 0.7, ease: EASE_OUT } },
};

const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 24, scale: 0.98 },
  visible: (delay: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.55, delay, ease: EASE_OUT },
  }),
  exit: { opacity: 0, scale: 0.96,
    transition: { duration: 0.22 } },
};

/* ═══════════════════════ ROOT COMPONENT ═══════════════════════ */
export default function Services() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const inView     = useInView(sectionRef, { once: true, margin: "-10% 0px" });
  const reduced    = useReducedMotion();
  const tabListId  = useId();

  /* Filter services by active category */
  const filtered = activeCategory === "all"
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  /* Featured service is always the first of the filtered set */
  const [featuredService, ...regularServices] = filtered;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative overflow-hidden py-24 lg:py-36"
      style={{ background: C.surface }}
    >
      {/* ── Background decoration ────────────────────────────── */}
      <SceneBg />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* ── Section header ─────────────────────────────────── */}
        <motion.div
          variants={sectionHeaderVariants}
          initial={reduced ? undefined : "hidden"}
          animate={inView || reduced ? "visible" : "hidden"}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16"
        >
          {/* Left — headline */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="h-px w-8 rounded-full" style={{ background: C.blue }} />
              <span
                className="text-[11px] font-bold uppercase tracking-[0.12em]"
                style={{ color: C.blue }}
              >
                Our Offerings
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-display tracking-[-0.02em] leading-[1.06] mb-4"
              style={{ fontSize: "clamp(32px, 4vw, 56px)", color: C.navy }}
            >
              Precision Services,{" "}
              <span
                className="font-display italic"
                style={{ color: C.blue, fontWeight: 400 }}
              >
                one roof.
              </span>
            </h2>
            <p
              className="text-[16px] leading-[1.75] max-w-[520px]"
              style={{ color: C.muted }}
            >
              Medical services refined for efficiency and empathy — every
              specialty, every stage of life, under one extraordinary roof.
            </p>
          </div>

          {/* Right — view all CTA */}
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-[13px] font-bold shrink-0 transition-all duration-200 hover:gap-3"
            style={{ color: C.blue }}
            aria-label="View full services directory"
          >
            View Full Directory
            <ChevronRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
        </motion.div>

        {/* ── Category filter tabs ────────────────────────────── */}
        <motion.div
          variants={sectionHeaderVariants}
          initial={reduced ? undefined : "hidden"}
          animate={inView || reduced ? "visible" : "hidden"}
          className="mb-10"
          style={{ transitionDelay: "0.1s" }}
        >
          <FilterTabs
            categories={CATEGORIES}
            active={activeCategory}
            onChange={setActiveCategory}
            tabListId={tabListId}
          />
        </motion.div>

        {/* ── Service cards ───────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {filtered.length === 0 ? (
              <EmptyState />
            ) : (
              <ServiceGrid
                featured={featuredService}
                regulars={regularServices}
                reduced={!!reduced}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom CTA strip ────────────────────────────────── */}
        <BottomCta inView={inView} reduced={!!reduced} />
      </div>
    </section>
  );
}

/* ═══════════════════════ SCENE BACKGROUND ═════════════════════ */
function SceneBg() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,87,184,0.11) 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
          opacity: 0.3,
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(ellipse, ${C.blue}08 0%, transparent 65%)`,
          filter: "blur(64px)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-[20%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(ellipse, ${C.teal}07 0%, transparent 65%)`,
          filter: "blur(56px)",
        }}
      />
    </>
  );
}

/* ═══════════════════════ FILTER TABS ══════════════════════════ */
interface FilterTabsProps {
  categories: typeof CATEGORIES;
  active: CategoryId;
  onChange: (id: CategoryId) => void;
  tabListId: string;
}

function FilterTabs({ categories, active, onChange, tabListId }: FilterTabsProps) {
  return (
    <div
      role="tablist"
      id={tabListId}
      aria-label="Filter services by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((cat) => {
        const isActive = cat.id === active;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${cat.id}`}
            onClick={() => onChange(cat.id)}
            className="relative px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              color:      isActive ? C.white  : C.muted,
              background: isActive ? C.blue   : C.white,
              border:     `1px solid ${isActive ? C.blue : C.border}`,
              boxShadow:  isActive
                ? `0 4px 14px rgba(0,87,184,0.28)`
                : `0 1px 4px rgba(2,29,61,0.06)`,
            }}
          >
            {/* Animated active indicator */}
            {isActive && (
              <motion.span
                layoutId="filter-active-pill"
                className="absolute inset-0 rounded-xl"
                style={{ background: C.blue, zIndex: -1 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════ SERVICE GRID ═════════════════════════ */
/**
 * Grid strategy:
 * - 1 featured card (full width on mobile, 2-col on md+, dark navy BG)
 * - Remaining cards in a 2→3 col responsive grid
 *
 * If only 1 service matches the filter, we render just the featured card at full width.
 */
interface ServiceGridProps {
  featured:  Service;
  regulars:  Service[];
  reduced:   boolean;
}

function ServiceGrid({ featured, regulars, reduced }: ServiceGridProps) {
  return (
    <div className="flex flex-col gap-5">

      {/* Featured card */}
      <FeaturedCard service={featured} reduced={reduced} />

      {/* Regular grid — only rendered if there are additional services */}
      {regulars.length > 0 && (
        <div
          className={`grid gap-5 ${
            regulars.length === 1
              ? "grid-cols-1 max-w-md"
              : regulars.length === 2
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {regulars.map((service, i) => (
            <RegularCard
              key={service.id}
              service={service}
              index={i}
              reduced={reduced}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════ FEATURED CARD ════════════════════════ */
/**
 * Full-width featured card with dark navy background.
 * Split layout on desktop: left = rich text content, right = booking panel.
 * This is the primary conversion driver in the section.
 */
function FeaturedCard({ service, reduced }: { service: Service; reduced: boolean }) {
  const Icon = service.icon;

  return (
    <motion.div
      key={service.id}
      variants={cardVariants}
      custom={0}
      initial={reduced ? undefined : "hidden"}
      animate="visible"
      className="group relative rounded-3xl overflow-hidden"
      style={{
        background: `linear-gradient(145deg, ${C.navy} 0%, #04306a 55%, #053a80 100%)`,
        boxShadow:  `0 4px 28px rgba(0,87,184,0.20), 0 1px 6px rgba(2,29,61,0.14)`,
      }}
      whileHover={reduced ? undefined : {
        y: -4,
        boxShadow: `0 20px 56px rgba(0,87,184,0.32), 0 4px 14px rgba(2,29,61,0.16)`,
        transition: { duration: 0.28, ease: EASE_OUT },
      }}
    >
      {/* Ambient glow on hover */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 15% 40%, ${C.blue}28 0%, transparent 65%)`,
        }}
      />

      {/* Decorative circle accents */}
      <div aria-hidden className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }} />
      <div aria-hidden className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">

        {/* ── Left: content ─────────────────────────────── */}
        <div className="p-8 lg:p-10 xl:p-12 flex flex-col gap-6">

          {/* Icon + category badge row */}
          <div className="flex items-center gap-4">
            <motion.div
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)" }}
              whileHover={reduced ? undefined : { scale: 1.12, rotate: -8, transition: { duration: 0.22 } }}
            >
              <Icon size={22} color="white" aria-hidden />
            </motion.div>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.70)" }}
            >
              Featured Service
            </span>
          </div>

          {/* Title */}
          <h3
            className="font-display leading-[1.1] tracking-[-0.015em]"
            style={{ fontSize: "clamp(24px, 3vw, 38px)", color: "#ffffff" }}
          >
            {service.title}
          </h3>

          {/* Description */}
          <p
            className="text-[15px] leading-[1.75] max-w-[540px]"
            style={{ color: "rgba(255,255,255,0.62)" }}
          >
            {service.description}
          </p>

          {/* Feature list */}
          <ul className="flex flex-col gap-2.5" aria-label="Included features">
            {service.features.map((f) => (
              <li key={f.label} className="flex items-center gap-2.5">
                <CheckCircle2 size={14} style={{ color: C.teal, flexShrink: 0 }} aria-hidden />
                <span className="text-[13px] font-medium" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {f.label}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <Link
              href={service.bookHref}
              className="inline-flex items-center gap-2 text-[13px] font-bold text-white px-5 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98]"
              style={{
                background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
                boxShadow: `0 4px 14px rgba(0,87,184,0.38)`,
              }}
              aria-label={`Book appointment for ${service.title}`}
            >
              <Calendar size={14} aria-hidden />
              Book Appointment
            </Link>
            <Link
              href={service.href}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold transition-all duration-200 group/link hover:gap-2.5"
              style={{ color: C.teal }}
              aria-label={`Learn more about ${service.title}`}
            >
              Learn More
              <ArrowRight size={13} className="group-hover/link:translate-x-0.5 transition-transform duration-200" aria-hidden />
            </Link>
          </div>
        </div>

        {/* ── Right: booking panel ──────────────────────── */}
        <BookingPanel service={service} reduced={reduced} />
      </div>
    </motion.div>
  );
}

/* ─── Booking panel — right side of featured card ─────────────── */
function BookingPanel({ service, reduced }: { service: Service; reduced: boolean }) {
  const slots = ["Today · 10:00 AM", "Today · 2:30 PM", "Tomorrow · 9:00 AM"];

  return (
    <div
      className="relative hidden lg:flex flex-col gap-4 p-8 xl:p-10 border-l min-w-[260px]"
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
    >
      {/* Header */}
      <div className="mb-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.13em] mb-1"
          style={{ color: "rgba(255,255,255,0.35)" }}>
          Next Available
        </p>
        <p className="text-[15px] font-bold text-white">Book a slot</p>
      </div>

      {/* Time slots */}
      <div className="flex flex-col gap-2">
        {slots.map((slot, i) => (
          <Link
            key={slot}
            href={`${service.bookHref}&slot=${i}`}
            className="flex items-center justify-between text-[12px] font-semibold px-4 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 group/slot"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(255,255,255,0.75)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)";
              (e.currentTarget as HTMLElement).style.color = "#fff";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.75)";
            }}
            aria-label={`Book ${service.title} for ${slot}`}
          >
            {slot}
            <ArrowRight size={11} aria-hidden className="opacity-0 group-hover/slot:opacity-100 transition-opacity" />
          </Link>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px" style={{ background: "rgba(255,255,255,0.08)" }} />

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: C.teal }}
        />
        <span className="text-[11px] font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>
          4.9 · 2,400+ reviews
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════ REGULAR CARD ═════════════════════════ */
/**
 * Standard service card — white surface.
 * Top accent line (service's unique color) expands on hover.
 * Icon animates on hover. Full keyboard focus state.
 */
interface RegularCardProps {
  service: Service;
  index:   number;
  reduced: boolean;
}

function RegularCard({ service, index, reduced }: RegularCardProps) {
  const Icon = service.icon;
  const a    = service.accent;

  return (
    <motion.div
      key={service.id}
      variants={cardVariants}
      custom={reduced ? 0 : (index + 1) * 0.09}
      initial={reduced ? undefined : "hidden"}
      animate="visible"
      className="group relative h-full rounded-3xl overflow-hidden"
      style={{
        background:   C.white,
        border:       `1px solid ${C.border}`,
        boxShadow:    "0 2px 14px rgba(2,29,61,0.06)",
      }}
      whileHover={reduced ? undefined : {
        y:         -5,
        boxShadow: `0 18px 44px rgba(2,29,61,0.11), 0 2px 8px rgba(2,29,61,0.07)`,
        borderColor: a.border,
        transition: { duration: 0.26, ease: EASE_OUT },
      }}
    >
      {/* Top accent bar — expands from left on hover */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[2.5px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out"
        style={{ background: `linear-gradient(90deg, ${a.primary}, transparent 80%)` }}
      />

      {/* Subtle inner glow on hover */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-3xl"
        style={{ background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${a.bg}, transparent)` }}
      />

      {/* Large decorative number — background */}
      <span
        aria-hidden
        className="absolute top-4 right-5 select-none pointer-events-none font-bold leading-none"
        style={{
          fontSize: "4.5rem",
          color: a.bg,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        0{index + 2}
      </span>

      {/* Card content */}
      <Link
        href={service.href}
        className="relative z-10 flex flex-col h-full p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset rounded-3xl"
        style={{ "--tw-ring-color": a.primary } as React.CSSProperties}
        aria-label={`${service.title} — ${service.description}`}
      >
        {/* Icon */}
        <div className="mb-6">
          <motion.div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: a.bg, border: `1px solid ${a.border}` }}
            whileHover={reduced ? undefined : {
              scale:  1.14,
              rotate: -8,
              transition: { duration: 0.22, type: "spring", stiffness: 400, damping: 22 },
            }}
          >
            <Icon size={20} style={{ color: a.primary }} aria-hidden />
          </motion.div>
        </div>

        {/* Text content */}
        <div className="flex flex-col gap-2.5 flex-1 mb-5">
          <h3
            className="text-[17px] font-bold leading-snug"
            style={{ color: C.navy }}
          >
            {service.title}
          </h3>
          <p
            className="text-[13.5px] leading-[1.72]"
            style={{ color: C.muted }}
          >
            {service.description}
          </p>
        </div>

        {/* Feature tags */}
        <ul
          className="flex flex-wrap gap-1.5 mb-6"
          aria-label={`${service.title} features`}
        >
          {service.features.map((f) => (
            <li
              key={f.label}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg"
              style={{ background: a.tag, color: a.tagText }}
            >
              {f.label}
            </li>
          ))}
        </ul>

        {/* Footer CTA row */}
        <div className="flex items-center justify-between pt-5"
          style={{ borderTop: `1px solid ${C.border}` }}>
          <Link
            href={service.bookHref}
            onClick={e => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-[12px] font-bold px-4 py-2 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{
              background: a.bg,
              border:     `1px solid ${a.border}`,
              color:      a.primary,
            }}
            aria-label={`Book ${service.title} appointment`}
          >
            <Calendar size={12} aria-hidden />
            Book Now
          </Link>

          <span
            className="inline-flex items-center gap-1 text-[12px] font-bold transition-all duration-200 group-hover:gap-2"
            style={{ color: C.hint }}
            aria-hidden
          >
            Details
            <ArrowRight
              size={12}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

/* ═══════════════════════ EMPTY STATE ══════════════════════════ */
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <p className="text-[17px] font-semibold mb-2" style={{ color: C.navy }}>
        No services in this category yet.
      </p>
      <p className="text-[14px]" style={{ color: C.hint }}>
        Check back soon or{" "}
        <Link href="/services" style={{ color: C.blue, fontWeight: 600 }}>
          view all services
        </Link>
        .
      </p>
    </motion.div>
  );
}

/* ═══════════════════════ BOTTOM CTA STRIP ═════════════════════ */
/**
 * Conversion strip — dark background, emergency number + book CTA.
 * Appears below the card grid to catch users who scrolled past the hero.
 */
function BottomCta({ inView, reduced }: { inView: boolean; reduced: boolean }) {
  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.5, ease: EASE_OUT }}
      className="mt-10 lg:mt-14 rounded-3xl overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${C.navy} 0%, #053a80 100%)`,
        boxShadow:  `0 8px 32px rgba(0,87,184,0.22)`,
      }}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-5 px-8 py-7">
        {/* Left — text */}
        <div>
          <p className="text-[16px] font-bold text-white mb-1">
            Not sure which service you need?
          </p>
          <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.55)" }}>
            Our care coordinators will guide you to the right specialist.
          </p>
        </div>

        {/* Right — CTAs */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="tel:+18005553427"
            className="inline-flex items-center gap-2 text-[13px] font-bold px-5 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "rgba(255,255,255,0.10)",
              border:     "1px solid rgba(255,255,255,0.15)",
              color:      "rgba(255,255,255,0.85)",
            }}
            aria-label="Call our care coordinator"
          >
            Call (800) 555-CARE
          </a>
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-2 text-[13px] font-bold text-white px-5 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
              boxShadow:  `0 4px 14px rgba(0,87,184,0.38)`,
            }}
            aria-label="Book a general appointment"
          >
            <Calendar size={14} aria-hidden />
            Book Appointment
          </Link>
        </div>
      </div>
    </motion.div>
  );
}