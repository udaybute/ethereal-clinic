/**
 * WhyChooseUs.tsx — Premium "Why Choose Us" Section
 * Ethereal Clinic · Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
 *
 * ─── DESIGN ARCHITECTURE ────────────────────────────────────────────────────────
 *  Layout:   Asymmetric bento grid — 1 hero card (2-col) + 5 supporting cards
 *  Motion:   Scroll-triggered stagger via Framer Motion useInView
 *  Theme:    Matches Hero/Navbar design tokens (navy, blue, teal)
 *  Type:     DM Serif Display headlines · Plus Jakarta Sans body
 * ───────────────────────────────────────────────────────────────────────────────
 */

"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  Users,
  Cpu,
  Sparkles,
  Clock,
  Award,
  HeartPulse,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

/* ═══════════════════════ DESIGN TOKENS ════════════════════════ */
// Single source of truth — mirrors Hero.tsx & Navbar.tsx
const C = {
  navy:      "#021d3d",
  blue:      "#0057b8",
  blueDark:  "#004292",
  teal:      "#0097a7",
  surface:   "#f4f8fd",
  white:     "#ffffff",
  muted:     "#425674",
  hint:      "#8899b4",
  border:    "rgba(2,29,61,0.09)",
  borderMd:  "rgba(2,29,61,0.13)",
};

/* ═══════════════════════ ANIMATION CONFIG ═════════════════════ */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Shared card entrance variant.
 * Each card receives a custom `delay` via the `custom` prop.
 */
const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay,
      ease: EASE_OUT,
    },
  }),
};

const headerVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/* ═══════════════════════ DATA ═════════════════════════════════ */
/**
 * HERO REASON — rendered as the full-width feature card with extra content.
 * Must be the single most compelling differentiator.
 */
const HERO_REASON = {
  icon: Users,
  number: "01",
  title: "World-Class Specialists, Under One Roof",
  body: "Our practitioners are recruited from the nation's leading medical institutions and research centers — Johns Hopkins, Mayo, AIIMS. 120+ board-certified experts collaborating in multidisciplinary teams so no case is ever handled in isolation.",
  proofPoints: [
    "Average 18+ years of specialist experience",
    "Multidisciplinary tumor boards & care conferences",
    "Direct access — no referral gatekeeping",
  ],
  accent: C.blue,
  accentBg: `${C.blue}0D`,
  accentBorder: `${C.blue}22`,
};

/**
 * SUPPORTING REASONS — rendered in the 2×2 + 1 bento grid.
 */
type ColorKey = "blue" | "teal" | "navy";

const REASONS: {
  icon: React.ElementType;
  number: string;
  title: string;
  body: string;
  color: ColorKey;
  span?: "wide";   // optional: span 2 cols on desktop
}[] = [
  {
    icon: Cpu,
    number: "02",
    title: "AI-Assisted Diagnostics",
    body: "3D imaging, genomic sequencing, and machine-learning triage deliver diagnoses up to 40% faster with measurably higher accuracy.",
    color: "teal",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Bespoke Care Plans",
    body: "Every protocol is built around your biological signature — not a textbook template. Precision medicine, personalized.",
    color: "blue",
  },
  {
    icon: Clock,
    number: "04",
    title: "Zero Wait Guarantee",
    body: "Our intelligent scheduling engine ensures you are seen within 10 minutes of your appointment — every time, guaranteed.",
    color: "navy",
    span: "wide",   // spans 2 columns on lg — creates visual rhythm break
  },
  {
    icon: Award,
    number: "05",
    title: "Award-Winning Outcomes",
    body: "Nationally recognized for patient satisfaction scores in the top 1% — 7 years running.",
    color: "teal",
  },
  {
    icon: HeartPulse,
    number: "06",
    title: "Holistic Wellness",
    body: "We treat the whole person — physical, mental, and preventive — not just the presenting condition.",
    color: "blue",
  },
];

/** Maps color key → concrete values */
const COLOR_MAP: Record<ColorKey, { icon: string; bg: string; border: string; num: string }> = {
  blue:  { icon: C.blue,  bg: `${C.blue}0E`,  border: `${C.blue}20`,  num: `${C.blue}18`  },
  teal:  { icon: C.teal,  bg: `${C.teal}0E`,  border: `${C.teal}22`,  num: `${C.teal}18`  },
  navy:  { icon: C.navy,  bg: `${C.navy}07`,  border: `${C.navy}14`,  num: `${C.navy}12`  },
};

/* ═══════════════════════ ROOT COMPONENT ═══════════════════════ */
export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  // Trigger once when 15% of the section scrolls into view
  const inView     = useInView(sectionRef, { once: true, margin: "-15% 0px" });
  const reduced    = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden py-24 lg:py-36"
      style={{ background: C.white }}
    >
      {/* ── Decorative background ──────────────────────────────── */}
      <SceneBg />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* ── Section header ─────────────────────────────────────── */}
        <SectionHeader inView={inView} reduced={!!reduced} />

        {/* ── Bento grid ─────────────────────────────────────────── */}
        <BentoGrid inView={inView} reduced={!!reduced} />

        {/* ── Bottom trust bar ───────────────────────────────────── */}
        <TrustBar inView={inView} reduced={!!reduced} />

      </div>
    </section>
  );
}

/* ═══════════════════════ SCENE BACKGROUND ═════════════════════ */
function SceneBg() {
  return (
    <>
      {/* Fine dot grid — very subtle */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,87,184,0.12) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          opacity: 0.28,
        }}
      />
      {/* Top-right gradient orb */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(ellipse, ${C.blue}08 0%, transparent 65%)`,
          filter: "blur(60px)",
        }}
      />
      {/* Bottom-left teal orb */}
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(ellipse, ${C.teal}07 0%, transparent 65%)`,
          filter: "blur(52px)",
        }}
      />
    </>
  );
}

/* ═══════════════════════ SECTION HEADER ═══════════════════════ */
function SectionHeader({ inView, reduced }: { inView: boolean; reduced: boolean }) {
  return (
    <motion.div
      variants={headerVariants}
      initial={reduced ? undefined : "hidden"}
      animate={inView || reduced ? "visible" : "hidden"}
      className="mb-14 lg:mb-20"
    >
      {/* Two-column asymmetric header on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.7fr] gap-8 items-end">

        {/* Left — headline block */}
        <div>
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-5">
            <div
              className="h-px w-8 rounded-full"
              style={{ background: C.blue }}
            />
            <span
              className="text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{ color: C.blue }}
            >
              Why Ethereal Clinic
            </span>
          </div>

          {/* Headline — DM Serif Display for authority */}
          <h2
            id="why-choose-heading"
            className="font-display leading-[1.06] tracking-[-0.02em] mb-0"
            style={{
              fontSize: "clamp(34px, 4vw, 58px)",
              color: C.navy,
            }}
          >
            The standard of care{" "}
            <span
              className="font-display italic"
              style={{ color: C.blue, fontWeight: 400 }}
            >
              reimagined.
            </span>
          </h2>
        </div>

        {/* Right — subtext + CTA */}
        <div className="flex flex-col gap-5 lg:pb-2">
          <p
            className="text-[16px] leading-[1.75]"
            style={{ color: C.muted }}
          >
            We combine elite medical training with a patient-first ethos that
            prioritizes your comfort, clarity, and complete recovery — at every step.
          </p>
          <a
            href="/services"
            className="inline-flex items-center gap-1.5 text-[13px] font-bold group w-fit transition-colors duration-200"
            style={{ color: C.blue }}
          >
            Explore all services
            <ArrowRight
              size={13}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════ BENTO GRID ════════════════════════════ */
/**
 * Layout strategy:
 *  Row 1: HeroCard (col-span-2) + SupportCard (col-span-1)  → 3 cols
 *  Row 2: SupportCard + WideCard (col-span-2)               → 3 cols
 *  Row 3: SupportCard + SupportCard                         → 2 cols (centered)
 *
 *  On mobile: all cards stack in a single column.
 */
function BentoGrid({ inView, reduced }: { inView: boolean; reduced: boolean }) {
  // Split the supporting reasons into pre/post the wide card
  const beforeWide = REASONS.filter((r) => r.span !== "wide").slice(0, 2);
  const wideCard   = REASONS.find((r) => r.span === "wide")!;
  const afterWide  = REASONS.filter((r) => r.span !== "wide").slice(2);

  return (
    <div className="flex flex-col gap-4 lg:gap-5">

      {/* ── Row 1: Hero card (wide) + first 2 support cards ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">

        {/* Hero card — spans 2 of 3 cols */}
        <div className="lg:col-span-2">
          <HeroCard inView={inView} reduced={reduced} delay={0} />
        </div>

        {/* First support card */}
        <div className="lg:col-span-1">
          <SupportCard
            reason={beforeWide[0]}
            index={0}
            inView={inView}
            reduced={reduced}
            delay={0.1}
          />
        </div>
      </div>

      {/* ── Row 2: second support + wide-span card ─────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
        <div className="lg:col-span-1">
          <SupportCard
            reason={beforeWide[1]}
            index={1}
            inView={inView}
            reduced={reduced}
            delay={0.18}
          />
        </div>
        <div className="lg:col-span-2">
          <WideCard reason={wideCard} inView={inView} reduced={reduced} delay={0.24} />
        </div>
      </div>

      {/* ── Row 3: two remaining support cards ─────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
        {afterWide.map((r, i) => (
          <SupportCard
            key={r.number}
            reason={r}
            index={i + 2}
            inView={inView}
            reduced={reduced}
            delay={0.3 + i * 0.08}
          />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ HERO CARD ════════════════════════════ */
/**
 * The primary feature card — richer content, dark gradient background,
 * proof-point list, and a subtle animated border glow.
 */
function HeroCard({
  inView,
  reduced,
  delay,
}: {
  inView: boolean;
  reduced: boolean;
  delay: number;
}) {
  const r = HERO_REASON;
  const Icon = r.icon;

  return (
    <motion.div
      custom={reduced ? 0 : delay}
      variants={cardVariants}
      initial={reduced ? undefined : "hidden"}
      animate={inView || reduced ? "visible" : "hidden"}
      className="group relative h-full rounded-3xl overflow-hidden cursor-default"
      style={{
        background: `linear-gradient(145deg, ${C.navy} 0%, #04306a 55%, #053d84 100%)`,
        boxShadow: `0 4px 24px rgba(0,87,184,0.18), 0 1px 4px rgba(2,29,61,0.12)`,
        minHeight: "340px",
      }}
      whileHover={reduced ? undefined : {
        y: -4,
        boxShadow: `0 20px 48px rgba(0,87,184,0.32), 0 4px 12px rgba(2,29,61,0.18)`,
        transition: { duration: 0.3, ease: EASE_OUT },
      }}
      role="article"
      aria-label={`Benefit: ${r.title}`}
    >
      {/* Inner glow on hover */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 15% 30%, ${C.blue}28 0%, transparent 65%)`,
        }}
      />

      {/* Decorative circle — top right */}
      <div
        aria-hidden
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
      />
      <div
        aria-hidden
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
      />

      <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full gap-6">

        {/* Top row: number + icon */}
        <div className="flex items-start justify-between">
          <span
            className="text-[11px] font-bold tracking-[0.14em] uppercase"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            {r.number}
          </span>
          <motion.div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.14)" }}
            whileHover={reduced ? undefined : { scale: 1.1, rotate: -6, transition: { duration: 0.25 } }}
          >
            <Icon size={22} color="white" />
          </motion.div>
        </div>

        {/* Title */}
        <h3
          className="font-display leading-[1.12] tracking-[-0.015em]"
          style={{ fontSize: "clamp(22px, 2.4vw, 32px)", color: "#ffffff" }}
        >
          {r.title}
        </h3>

        {/* Body */}
        <p
          className="text-[14px] leading-[1.75] flex-1"
          style={{ color: "rgba(255,255,255,0.62)" }}
        >
          {r.body}
        </p>

        {/* Proof-point list */}
        <ul className="flex flex-col gap-2.5" aria-label="Key highlights">
          {r.proofPoints.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <CheckCircle2
                size={14}
                className="flex-shrink-0 mt-0.5"
                style={{ color: C.teal }}
                aria-hidden
              />
              <span
                className="text-[13px] font-medium"
                style={{ color: "rgba(255,255,255,0.75)" }}
              >
                {pt}
              </span>
            </li>
          ))}
        </ul>

        {/* Bottom CTA link */}
        <a
          href="/find-a-doctor"
          className="inline-flex items-center gap-1.5 text-[12px] font-bold group/link w-fit transition-opacity duration-200 hover:opacity-80"
          style={{ color: C.teal }}
        >
          Meet our specialists
          <ArrowRight
            size={12}
            className="group-hover/link:translate-x-1 transition-transform duration-200"
          />
        </a>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════ SUPPORT CARD ═════════════════════════ */
/**
 * Standard feature card — white surface, icon, title, body, animated
 * bottom-border accent on hover.
 */
function SupportCard({
  reason,
  index,
  inView,
  reduced,
  delay,
}: {
  reason: typeof REASONS[0];
  index: number;
  inView: boolean;
  reduced: boolean;
  delay: number;
}) {
  const colors = COLOR_MAP[reason.color];
  const Icon   = reason.icon;

  return (
    <motion.div
      custom={reduced ? 0 : delay}
      variants={cardVariants}
      initial={reduced ? undefined : "hidden"}
      animate={inView || reduced ? "visible" : "hidden"}
      className="group relative h-full rounded-3xl overflow-hidden cursor-default"
      style={{
        background: C.white,
        border: `1px solid ${C.border}`,
        boxShadow: "0 2px 12px rgba(2,29,61,0.06)",
      }}
      whileHover={reduced ? undefined : {
        y: -5,
        boxShadow: `0 16px 40px rgba(2,29,61,0.11)`,
        borderColor: colors.border,
        transition: { duration: 0.28, ease: EASE_OUT },
      }}
      role="article"
      aria-label={`Benefit: ${reason.title}`}
    >
      {/* Animated bottom accent bar */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
        style={{ background: `linear-gradient(90deg, ${colors.icon}, transparent)` }}
      />

      <div className="relative z-10 p-7 flex flex-col gap-5 h-full">

        {/* Top row: icon + number */}
        <div className="flex items-start justify-between">
          <motion.div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
            whileHover={reduced ? undefined : { scale: 1.12, rotate: -8, transition: { duration: 0.22 } }}
          >
            <Icon size={20} style={{ color: colors.icon }} aria-hidden />
          </motion.div>
          <span
            className="text-[32px] font-bold leading-none select-none"
            style={{ color: colors.num, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            aria-hidden
          >
            {reason.number}
          </span>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-2.5 flex-1">
          <h3
            className="text-[17px] font-bold leading-snug"
            style={{ color: C.navy }}
          >
            {reason.title}
          </h3>
          <p
            className="text-[13.5px] leading-[1.7]"
            style={{ color: C.muted }}
          >
            {reason.body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════ WIDE CARD ════════════════════════════ */
/**
 * Horizontal card (spans 2 cols on desktop) — split layout:
 * left side has text, right side has a large stat callout.
 * Creates a visual rhythm break in the grid.
 */
function WideCard({
  reason,
  inView,
  reduced,
  delay,
}: {
  reason: typeof REASONS[0];
  inView: boolean;
  reduced: boolean;
  delay: number;
}) {
  const colors = COLOR_MAP[reason.color];
  const Icon   = reason.icon;

  return (
    <motion.div
      custom={reduced ? 0 : delay}
      variants={cardVariants}
      initial={reduced ? undefined : "hidden"}
      animate={inView || reduced ? "visible" : "hidden"}
      className="group relative h-full rounded-3xl overflow-hidden cursor-default"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        boxShadow: "0 2px 12px rgba(2,29,61,0.06)",
      }}
      whileHover={reduced ? undefined : {
        y: -5,
        boxShadow: `0 16px 40px rgba(2,29,61,0.11)`,
        transition: { duration: 0.28, ease: EASE_OUT },
      }}
      role="article"
      aria-label={`Benefit: ${reason.title}`}
    >
      {/* Animated accent bar */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
        style={{ background: `linear-gradient(90deg, ${colors.icon}, transparent)` }}
      />

      <div className="relative z-10 p-7 lg:p-9 grid grid-cols-1 sm:grid-cols-[1fr_auto] items-center gap-8">

        {/* Left — icon + text */}
        <div className="flex flex-col gap-5">
          <motion.div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
            whileHover={reduced ? undefined : { scale: 1.12, rotate: -8, transition: { duration: 0.22 } }}
          >
            <Icon size={20} style={{ color: colors.icon }} aria-hidden />
          </motion.div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.1em]"
                style={{ color: colors.num.replace("18", "55") }}
                aria-hidden
              >
                {reason.number}
              </span>
            </div>
            <h3
              className="text-[19px] font-bold leading-snug mb-2.5"
              style={{ color: C.navy }}
            >
              {reason.title}
            </h3>
            <p
              className="text-[13.5px] leading-[1.72]"
              style={{ color: C.muted }}
            >
              {reason.body}
            </p>
          </div>
        </div>

        {/* Right — big stat callout */}
        <div
          className="flex-shrink-0 flex flex-col items-center justify-center rounded-2xl px-8 py-6 text-center"
          style={{
            background: C.white,
            border: `1px solid ${C.border}`,
            minWidth: "140px",
          }}
        >
          <span
            className="block text-[44px] font-bold leading-none mb-1.5"
            style={{ color: C.blue, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            aria-label="Within 10 minutes"
          >
            &lt;10
          </span>
          <span
            className="block text-[11px] font-bold uppercase tracking-widest"
            style={{ color: C.hint }}
          >
            Minutes wait
          </span>
          <span
            className="block text-[11px] mt-1"
            style={{ color: C.hint }}
          >
            Guaranteed
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════ TRUST BAR ════════════════════════════ */
/**
 * Bottom strip of 3 key social-proof numbers — adds a quantified trust layer
 * beneath the feature cards before the next section.
 */
function TrustBar({ inView, reduced }: { inView: boolean; reduced: boolean }) {
  const stats = [
    { value: "15,000+", label: "Patients Treated",       sub: "Since 2005"                  },
    { value: "4.9 / 5", label: "Patient Satisfaction",   sub: "Based on 3,200+ reviews"     },
    { value: "#1",      label: "Regional Hospital Rank",  sub: "7 consecutive years"         },
  ];

  return (
    <motion.div
      custom={0}
      variants={{
        hidden:  { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.45, ease: EASE_OUT } },
      }}
      initial={reduced ? undefined : "hidden"}
      animate={inView || reduced ? "visible" : "hidden"}
      className="mt-10 lg:mt-14 rounded-3xl overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${C.navy} 0%, #053a80 100%)`,
        boxShadow: `0 8px 32px rgba(0,87,184,0.22)`,
      }}
      aria-label="Trust statistics"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
        style={{ "--tw-divide-opacity": 1, "--tw-divide-color": "rgba(255,255,255,0.08)" } as React.CSSProperties}
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            custom={reduced ? 0 : 0.5 + i * 0.1}
            variants={cardVariants}
            initial={reduced ? undefined : "hidden"}
            animate={inView || reduced ? "visible" : "hidden"}
            className="flex flex-col items-center text-center px-8 py-8 gap-1.5"
          >
            <span
              className="text-[36px] font-bold leading-none"
              style={{ color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {s.value}
            </span>
            <span
              className="text-[13px] font-semibold"
              style={{ color: "rgba(255,255,255,0.70)" }}
            >
              {s.label}
            </span>
            <span
              className="text-[11px]"
              style={{ color: "rgba(255,255,255,0.38)" }}
            >
              {s.sub}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}