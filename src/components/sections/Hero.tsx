/**
 * Hero.tsx — Premium Healthcare Hero Section
 * Elvatrixa / UB Cinematic build · Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
 *
 * ─── FONT SETUP (add to app/layout.tsx) ────────────────────────────────────────
 * import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
 *
 * const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"], variable: "--font-display", style: ["normal","italic"] });
 * const sans  = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
 *
 * <body className={`${serif.variable} ${sans.variable} font-sans`}>
 *
 * ─── GLOBALS (add to globals.css) ──────────────────────────────────────────────
 * .font-display { font-family: var(--font-display), Georgia, serif; }
 *
 * @keyframes ecg {
 *   0%   { stroke-dashoffset: 600; }
 *   100% { stroke-dashoffset: 0;   }
 * }
 * .ecg-path { stroke-dasharray: 600; stroke-dashoffset: 600; animation: ecg 3s ease-in-out infinite; }
 *
 * @keyframes float-a { 0%,100% { transform: translateY(0);   } 50% { transform: translateY(-8px); } }
 * @keyframes float-b { 0%,100% { transform: translateY(0);   } 50% { transform: translateY(-6px); } }
 * @keyframes float-c { 0%,100% { transform: translateY(-4px);} 50% { transform: translateY(4px);  } }
 * .float-a { animation: float-a 4.5s ease-in-out infinite; }
 * .float-b { animation: float-b 5.5s ease-in-out infinite 0.8s; }
 * .float-c { animation: float-c 5s  ease-in-out infinite 1.4s; }
 * ───────────────────────────────────────────────────────────────────────────────
 */

"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Phone,
  MapPin,
  Clock,
  Shield,
  Award,
  Users,
  Heart,
  ChevronRight,
  Zap,
  BadgeCheck,
  Star,
} from "lucide-react";
import heroimage from "../../../public/images/hero/hero-image.svg";

/* ═══════════════════════ DESIGN TOKENS ════════════════════════ */
// All hex values kept in one place — change here to retheme.
const C = {
  navy:       "#021d3d",   // deepest text / dark surfaces
  blue:       "#0057b8",   // primary brand
  blueDark:   "#004292",   // hover state
  teal:       "#0097a7",   // accent
  tealLight:  "#e0f7fa",   // accent bg
  surface:    "#f4f8fd",   // page bg
  white:      "#ffffff",
  muted:      "#425674",   // body text
  hint:       "#8899b4",   // captions, labels
  border:     "rgba(2,29,61,0.09)",
  glass:      "rgba(255,255,255,0.82)",
  glassBlur:  "blur(16px)",
  shadow:     "0 24px 64px rgba(2,29,61,0.14)",
  shadowSm:   "0 8px 24px rgba(2,29,61,0.10)",
};

/* ═══════════════════════ ANIMATION HELPERS ════════════════════ */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0, y = 20) => ({
  initial:    { opacity: 0, y },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: EASE_OUT },
});

const fadeIn = (delay = 0) => ({
  initial:    { opacity: 0 },
  animate:    { opacity: 1 },
  transition: { duration: 0.5, delay },
});

/* ═══════════════════════ STATIC DATA ══════════════════════════ */
const INFO_BAR = [
  { Icon: MapPin, text: "123 Medical Center Dr, New York, NY" },
  { Icon: Clock,  text: "Mon – Sat: 8 AM – 8 PM  ·  Sun: 10 AM – 4 PM" },
  { Icon: Phone,  text: "+1 (800) 555-CARE", highlight: true },
];

const STATS = [
  { value: "15K+", label: "Patients Treated",  color: C.blue },
  { value: "4.9★", label: "Average Rating",    color: C.teal },
  { value: "120+", label: "Expert Doctors",    color: C.navy },
  { value: "18 yr", label: "Of Excellence",   color: C.hint },
];

const TRUST_BADGES = [
  { Icon: BadgeCheck, label: "Joint Commission Accredited" },
  { Icon: Shield,     label: "HIPAA Compliant" },
  { Icon: Star,       label: "Top Hospital 2024" },
  { Icon: Zap,        label: "ISO 9001:2015 Certified" },
  { Icon: Award,      label: "Trusted by 15,000+ Patients" },
];

/* ═══════════════════════ ROOT COMPONENT ═══════════════════════ */
export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative flex flex-col overflow-hidden"
      style={{ background: C.surface, minHeight: "100svh" }}
    >
      {/* ── Layered background ─────────────────────────────────── */}
      <SceneBg />

      {/* ── Main content ───────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 w-full py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 xl:gap-20 items-center">
            <LeftCopy reduced={!!reduced} />
            <RightVisual reduced={!!reduced} />
          </div>
        </div>
      </div>

      {/* ── Trust badges strip ─────────────────────────────────── */}
      <TrustStrip />
    </section>
  );
}

/* ═══════════════════════ SCENE BACKGROUND ═════════════════════ */
function SceneBg() {
  return (
    <>
      {/* Mesh gradient — three-layer radial */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 75% 60% at 72% 25%, rgba(0,87,184,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 55% 70% at 8%  85%, rgba(0,151,167,0.07) 0%, transparent 55%),
            radial-gradient(ellipse 45% 45% at 50% 0%,  rgba(255,255,255,0.9) 0%, transparent 50%)
          `,
        }}
      />

      {/* Subtle dot-grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, ${C.blue}22 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          opacity: 0.35,
        }}
      />

      {/* ECG decoration — bottom band */}
      <div
        aria-hidden
        className="absolute bottom-24 left-0 right-0 pointer-events-none overflow-hidden"
        style={{ opacity: 0.05 }}
      >
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 L180,40 L220,16 L260,64 L300,8 L340,72 L380,40 L560,40
               L600,24 L640,56 L680,40 L860,40 L900,20 L940,60 L980,12 L1020,68 L1060,40
               L1260,40 L1300,28 L1340,52 L1380,40 L1440,40"
            fill="none"
            stroke={C.blue}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Floating blob — slow drift */}
      <motion.div
        aria-hidden
        className="absolute top-24 right-[8%] w-[480px] h-[480px] rounded-full pointer-events-none"
        animate={{ x: [0, 18, 0], y: [0, -14, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: `radial-gradient(ellipse, ${C.blue}12 0%, transparent 70%)`,
          filter: "blur(48px)",
        }}
      />
    </>
  );
}

/* ═══════════════════════ INFO STRIP ═══════════════════════════ */
function InfoStrip() {
  return (
    <motion.div
      {...fadeIn(0)}
      className="relative z-20"
      style={{ background: C.navy, color: "#fff" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Location / Hours / Phone */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-7">
          {INFO_BAR.map(({ Icon, text, highlight }) => (
            <span
              key={text}
              className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide"
              style={{ color: highlight ? "#60d0e0" : "rgba(173,210,240,0.72)" }}
            >
              <Icon size={11} />
              {text}
            </span>
          ))}
        </div>
        {/* Accepting patients pill */}
        <span className="hidden md:flex items-center gap-1.5 text-[11px] font-semibold tracking-wide" style={{ color: "rgba(173,210,240,0.55)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Accepting New Patients
        </span>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════ LEFT COPY ════════════════════════════ */
function LeftCopy({ reduced }: { reduced: boolean }) {
  return (
    <div className="flex flex-col">

      {/* ─ Eyebrow chip ─ */}
      <motion.div {...fadeUp(0.08, 12)}>
        <span
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6"
          style={{
            background: `${C.blue}10`,
            border: `1px solid ${C.blue}22`,
            color: C.blue,
          }}
        >
          <Award size={12} />
          Board-Certified Specialists · Est. 2005
        </span>
      </motion.div>

      {/* ─ Headline ─ */}
      <motion.h1
        {...fadeUp(0.18, 32)}
        className="font-display mb-6 leading-[1.04] tracking-[-0.02em]"
        style={{
          fontSize: "clamp(42px, 5.5vw, 78px)",
          color: C.navy,
        }}
      >
        Exceptional care,{" "}
        <span style={{ color: C.blue }}>every</span>{" "}
        <span
          className="font-display italic"
          style={{ color: C.teal, fontWeight: 400 }}
        >
          step of the way.
        </span>
      </motion.h1>

      {/* ─ Subtext ─ */}
      <motion.p
        {...fadeUp(0.3, 20)}
        className="text-[17px] leading-[1.7] mb-10 max-w-[520px]"
        style={{ color: C.muted }}
      >
        A multidisciplinary team of 120+ specialists delivering precision medicine
        with the warmth of a neighborhood clinic — because your health deserves both.
      </motion.p>

      {/* ─ CTA row ─ */}
      <motion.div {...fadeUp(0.42, 16)} className="flex flex-wrap items-center gap-3 mb-12">

        {/* Primary */}
        <Link
          href="/book-appointment"
          className="group relative inline-flex items-center gap-2.5 text-white text-[15px] font-semibold px-7 py-4 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
          style={{
            background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
            boxShadow: `0 4px 16px ${C.blue}38`,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 32px ${C.blue}50`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${C.blue}38`;
          }}
        >
          Book Appointment
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
        </Link>

        {/* Secondary — Call */}
        <a
          href="tel:+18005553427"
          className="inline-flex items-center gap-2 text-[15px] font-semibold px-7 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
          style={{
            background: C.glass,
            backdropFilter: C.glassBlur,
            border: `1px solid ${C.border}`,
            color: C.navy,
            boxShadow: C.shadowSm,
          }}
        >
          <Phone size={15} />
          Call Now
        </a>

        {/* Ghost link */}
        <Link
          href="/services"
          className="inline-flex items-center gap-1 text-[14px] font-medium px-3 py-4 transition-all duration-200 hover:gap-2"
          style={{ color: C.blue }}
        >
          View services <ChevronRight size={14} />
        </Link>
      </motion.div>

      {/* ─ Stats row ─ */}
      <motion.div
        {...fadeUp(0.54, 16)}
        className="flex flex-wrap items-center gap-8 pt-8"
        style={{ borderTop: `1px solid ${C.border}` }}
      >
        {STATS.map(({ value, label, color }, i) => (
          <motion.div
            key={label}
            initial={reduced ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56 + i * 0.08, duration: 0.45 }}
          >
            <p className="text-[26px] font-bold leading-none mb-1" style={{ color }}>
              {value}
            </p>
            <p
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: C.hint }}
            >
              {label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/* ═══════════════════════ RIGHT VISUAL ═════════════════════════ */
function RightVisual({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, x: 40, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.22, ease: EASE_OUT }}
      className="relative hidden lg:block"
    >
      {/* Glow halo */}
      <div
        aria-hidden
        className="absolute inset-0 scale-110 pointer-events-none rounded-[3rem]"
        style={{
          background: `radial-gradient(ellipse, ${C.blue}14 0%, ${C.teal}08 50%, transparent 75%)`,
          filter: "blur(48px)",
        }}
      />

      {/* ── Main image card ─────────────────────────────── */}
      <div
        className="relative z-10 overflow-hidden"
        style={{ borderRadius: "2.5rem", boxShadow: C.shadow }}
      >
        <Image
          src={heroimage}
          alt="Board-certified doctors in our state-of-the-art medical facility"
          width={580}
          height={700}
          className="w-full object-cover"
          style={{ aspectRatio: "5/6" }}
          priority
        />

        {/* Gradient vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${C.navy}30 0%, transparent 45%)`,
          }}
        />

        {/* Animated ECG on image */}
        <div
          aria-hidden
          className="absolute bottom-6 left-6 right-6 overflow-hidden"
          style={{ opacity: 0.55 }}
        >
          <svg viewBox="0 0 340 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              className="ecg-path"
              d="M0,20 L50,20 L70,8 L90,32 L110,4 L130,36 L150,20 L200,20
                 L220,12 L240,28 L260,20 L310,20 L340,20"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* ── Floating card: 24/7 Emergency ───────────────── */}
      <motion.div
        initial={reduced ? undefined : { opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65 }}
        className="absolute -top-5 -right-8 z-20 float-a"
      >
        <GlassCard
          Icon={Heart}
          iconBg={`${C.tealLight}`}
          iconColor="#e11d48"
          title="24/7 Emergency"
          subtitle="Immediate care available"
          pulse
        />
      </motion.div>

      {/* ── Floating card: Patients ──────────────────────── */}
      <motion.div
        initial={reduced ? undefined : { opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="absolute -left-10 top-[36%] z-20 float-b"
      >
        <GlassCard
          Icon={Users}
          iconBg={`${C.blue}12`}
          iconColor={C.blue}
          title="15,000+ Patients"
          subtitle="Successfully treated"
        />
      </motion.div>

      {/* ── Floating card: Board Certified ──────────────── */}
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.95 }}
        className="absolute -bottom-7 left-4 z-20 float-c"
      >
        <GlassCard
          Icon={Shield}
          iconBg="#d1fae5"
          iconColor="#059669"
          title="Board Certified"
          subtitle="120+ specialists on staff"
        />
      </motion.div>

      {/* ── Appointment mini-widget ──────────────────────── */}
      <motion.div
        initial={reduced ? undefined : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="absolute -right-7 bottom-24 z-20 float-b"
        style={{
          background: `linear-gradient(135deg, ${C.blue} 0%, #0070e0 100%)`,
          borderRadius: "1.25rem",
          padding: "1rem 1.125rem",
          boxShadow: `0 16px 40px ${C.blue}40`,
          color: "#fff",
          minWidth: "175px",
        }}
      >
        <p
          className="text-[10px] font-bold uppercase tracking-widest mb-1"
          style={{ opacity: 0.65 }}
        >
          Next Available Slot
        </p>
        <p className="text-[16px] font-bold mb-3">Today · 3:30 PM</p>
        <Link
          href="/book"
          className="flex items-center justify-center gap-1.5 text-[11px] font-bold py-2 px-3 rounded-xl transition-colors w-full"
          style={{
            background: "#fff",
            color: C.blue,
          }}
        >
          Reserve Slot <ArrowRight size={11} />
        </Link>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════ GLASS CARD ═══════════════════════════ */
function GlassCard({
  Icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  pulse,
}: {
  Icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
  pulse?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-3"
      style={{
        background: C.glass,
        backdropFilter: C.glassBlur,
        WebkitBackdropFilter: C.glassBlur,
        border: "1px solid rgba(255,255,255,0.7)",
        borderRadius: "1rem",
        padding: "0.75rem 1rem",
        boxShadow: "0 8px 32px rgba(2,29,61,0.12)",
        minWidth: "195px",
      }}
    >
      {/* Icon circle */}
      <div
        className="relative flex-shrink-0 flex items-center justify-center"
        style={{
          width: 38,
          height: 38,
          borderRadius: "0.6rem",
          background: iconBg,
        }}
      >
        <Icon size={17} style={{ color: iconColor }} />
        {pulse && (
          <span
            className="absolute -top-0.5 -right-0.5 animate-pulse rounded-full"
            style={{ width: 8, height: 8, background: "#e11d48" }}
          />
        )}
      </div>

      {/* Text */}
      <div>
        <p className="text-[13px] font-bold leading-tight" style={{ color: C.navy }}>
          {title}
        </p>
        <p className="text-[11px] mt-0.5" style={{ color: C.hint }}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════ TRUST STRIP ══════════════════════════ */
function TrustStrip() {
  return (
    <motion.div
      {...fadeIn(0.7)}
      className="relative z-10"
      style={{
        background: C.glass,
        backdropFilter: C.glassBlur,
        borderTop: `1px solid ${C.border}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">

          <p
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: C.hint }}
          >
            Our Standards
          </p>

          <div className="flex flex-wrap justify-center items-center gap-5 md:gap-9">
            {TRUST_BADGES.map(({ Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 text-[12px] font-semibold transition-opacity duration-300 opacity-50 hover:opacity-100 cursor-default"
                style={{ color: C.blue }}
              >
                <Icon size={13} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}