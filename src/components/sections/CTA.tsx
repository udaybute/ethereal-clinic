/**
 * CTA.tsx — Premium Skeuomorphic Call-to-Action Section
 * Ethereal Clinic · Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
 *
 * ─── DESIGN LANGUAGE ─────────────────────────────────────────────────────────────
 *  Aesthetic:    Deep-navy brushed-metal medical plaque with physical depth
 *  Texture:      CSS-generated noise grain (SVG feTurbulence) + multi-angle
 *                linear gradients simulating a brushed/milled metal surface
 *  Depth system: 5-layer shadow stack → outer glow → card shadow → inset highlight
 *                → button raise shadow → button press depression
 *  Typography:   DM Serif Display (embossed serif headline) + Plus Jakarta Sans body
 *  Motion:       Cursor-tracked ambient light, spring button press, stagger entrance
 *
 * ─── SKEUOMORPHIC TECHNIQUES USED ───────────────────────────────────────────────
 *  1. Brushed metal surface  — repeating-linear-gradient at 15° simulates brushing
 *  2. Noise grain overlay    — SVG feTurbulence filter at low opacity for tactility
 *  3. Inset card panel       — box-shadow: inset creates recessed panel effect
 *  4. Beveled edges          — top highlight + bottom shadow on container
 *  5. Embossed text          — text-shadow pair (light top, dark bottom)
 *  6. Button: raised state   — multi-layer drop shadow below + top specular
 *  7. Button: pressed state  — translateY(2px) + shadow collapses inward
 *  8. Ambient light drift    — cursor position → radial gradient shifts
 *  9. Badge: riveted look    — solid ring border + inset shadow + icon
 * ────────────────────────────────────────────────────────────────────────────────
 */

"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useTransform,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  Calendar,
  Phone,
  ShieldCheck,
  Award,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

/* ═══════════════════════ DESIGN TOKENS ════════════════════════ */
const C = {
  navy:       "#021d3d",
  navyDeep:   "#010f22",
  navyMid:    "#032447",
  blue:       "#0057b8",
  blueDark:   "#004292",
  teal:       "#0097a7",
  tealLight:  "#00bcd4",
  gold:       "#c9a84c",   // premium accent — medical award gold
  goldLight:  "#e8c96e",
  white:      "#ffffff",
  hint:       "#8899b4",
} as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* ═══════════════════════ ANIMATION VARIANTS ═══════════════════ */
const containerVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.97, y: 32 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.85, ease: EASE_OUT },
  },
};

const staggerVariants: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
};

const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0,
    transition: { duration: 0.6, ease: EASE_OUT } },
};

/* ═══════════════════════ TRUST ITEMS ══════════════════════════ */
const TRUST_ITEMS = [
  { Icon: ShieldCheck, label: "HIPAA Certified"       },
  { Icon: Award,       label: "Top-Rated 2024"        },
  { Icon: Clock,       label: "24/7 Emergency Care"   },
  { Icon: CheckCircle2,label: "15,000+ Patients"      },
];

/* ═══════════════════════ ROOT COMPONENT ═══════════════════════ */
export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView     = useInView(sectionRef, { once: true, margin: "-12% 0px" });
  const reduced    = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="relative py-24 lg:py-36 overflow-hidden"
      style={{
        /* ── Section background: deep navy linen ── */
        background: C.navyDeep,
      }}
    >
      {/* ── Background layers ────────────────────────────────── */}
      <SectionBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* ── Metal plaque card ────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial={reduced ? undefined : "hidden"}
          animate={inView || reduced ? "visible" : "hidden"}
        >
          <MetalPlaque reduced={!!reduced} />
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════ SECTION BACKGROUND ═══════════════════ */
/**
 * Four-layer background:
 * 1. Deep navy base
 * 2. Diagonal repeating-gradient simulating coarse linen/fabric
 * 3. SVG noise filter overlay for grain texture
 * 4. Radial vignette to focus attention on the card
 */
function SectionBackground() {
  return (
    <>
      {/* Diagonal fabric weave — CSS-only, no image required */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              135deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.012) 2px,
              rgba(255,255,255,0.012) 4px
            ),
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.008) 2px,
              rgba(255,255,255,0.008) 4px
            )
          `,
        }}
      />

      {/* SVG noise grain overlay — creates fine-grained paper texture */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.18, mixBlendMode: "overlay" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="cta-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cta-noise)" />
      </svg>

      {/* Deep blue radial glow — top center, frames the card */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] h-[70%] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 0%, ${C.blue}18 0%, transparent 65%)`,
        }}
      />

      {/* Bottom vignette */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${C.navyDeep} 0%, transparent 100%)`,
        }}
      />

      {/* Gold accent dot — decorative, top-right */}
      <div
        aria-hidden
        className="absolute top-16 right-[8%] w-2 h-2 rounded-full pointer-events-none"
        style={{ background: C.gold, boxShadow: `0 0 16px ${C.gold}80` }}
      />
      <div
        aria-hidden
        className="absolute bottom-20 left-[6%] w-1.5 h-1.5 rounded-full pointer-events-none"
        style={{ background: C.teal, boxShadow: `0 0 12px ${C.teal}60` }}
      />
    </>
  );
}

/* ═══════════════════════ METAL PLAQUE ════════════════════════ */
/**
 * The main skeuomorphic element — a premium brushed-metal medical plaque.
 *
 * Depth achieved through:
 * - Outer glow: diffuse blue ambient light leaking from behind the card
 * - Card shadow: hard offset shadow below (simulates raised surface)
 * - Top bevel: 1px white highlight at the top edge (light source from above-left)
 * - Bottom bevel: 1px dark line at the bottom edge (shadow from raised surface)
 * - Brushed metal: repeating-linear-gradient at 15° (thin, fast stripes)
 * - Noise grain: second SVG filter for fine metal texture
 * - Inner panel: recessed dark panel with inset shadow for nested depth
 */
function MetalPlaque({ reduced }: { reduced: boolean }) {
  const cardRef  = useRef<HTMLDivElement>(null);

  /* ── Cursor-tracked ambient light ────────────────────────── */
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const lightX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const lightY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const ambientX = useTransform(lightX, [0, 1], ["20%", "80%"]);
  const ambientY = useTransform(lightY, [0, 1], ["10%", "70%"]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current || reduced) return;
      const r  = cardRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - r.left) / r.width);
      mouseY.set((e.clientY - r.top) / r.height);
    },
    [mouseX, mouseY, reduced]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative"
      style={{
        /* ── Outer atmospheric glow — light leaking from behind ── */
        filter: "drop-shadow(0 0 60px rgba(0,87,184,0.22)) drop-shadow(0 0 120px rgba(0,87,184,0.10))",
      }}
    >
      {/* ── Main plaque surface ─────────────────────────────── */}
      <div
        className="relative rounded-[2.5rem] overflow-hidden"
        style={{
          /*
           * SHADOW STACK (bottom to top):
           * 1. Large soft shadow — overall raised presence
           * 2. Tight crisp shadow — hard surface contact
           * 3. Bottom bevel — dark lower edge
           * 4. Top highlight inset — light from above-left
           * 5. Deep ambient inset — subtle inner darkness at edges
           */
          boxShadow: `
            0 40px 100px rgba(1,9,20,0.85),
            0 20px 40px  rgba(1,9,20,0.60),
            0 4px  12px  rgba(1,9,20,0.50),
            inset 0 1px 0 rgba(255,255,255,0.12),
            inset 0 -1px 0 rgba(0,0,0,0.60),
            inset 0 0 80px rgba(0,0,0,0.25)
          `,

          /*
           * BRUSHED METAL SURFACE:
           * Ultra-thin repeating stripes at 15° angle → horizontal brushing
           * Three gradient layers build up the full metal illusion:
           *   a. Base: dark navy with slight blue cast
           *   b. Brush strokes: very thin white/transparent alternation at angle
           *   c. Radial specular: bright spot at top-left (light source)
           */
          background: `
            radial-gradient(ellipse 55% 40% at 28% 18%, rgba(255,255,255,0.055) 0%, transparent 55%),
            repeating-linear-gradient(
              15deg,
              transparent,
              transparent 1.5px,
              rgba(255,255,255,0.018) 1.5px,
              rgba(255,255,255,0.018) 3px
            ),
            linear-gradient(
              160deg,
              #082d5a 0%,
              #052244 25%,
              #021d3d 50%,
              #031a38 75%,
              #010f20 100%
            )
          `,
        }}
      >
        {/* ── Noise grain on the card itself ─────────────────── */}
        <svg
          aria-hidden
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          style={{ opacity: 0.10, mixBlendMode: "overlay" }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="metal-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.88"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#metal-grain)" />
        </svg>

        {/* ── Cursor-tracked ambient light ─────────────────── */}
        {!reduced && (
          <motion.div
            aria-hidden
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{
              background: useTransform(
                [ambientX, ambientY],
                ([x, y]) =>
                  `radial-gradient(ellipse 60% 45% at ${x} ${y}, rgba(0,87,184,0.18) 0%, transparent 65%)`
              ) as any,
            }}
          />
        )}

        {/* ── Content ──────────────────────────────────────── */}
        <div className="relative z-10 px-8 sm:px-12 lg:px-16 xl:px-20 py-14 lg:py-20">

          {/* ── Top rivet / badge strip ────────────────────── */}
          <RivetedBadge />

          {/* ── Main content grid ──────────────────────────── */}
          <motion.div
            variants={staggerVariants}
            initial={reduced ? undefined : "hidden"}
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center mt-10"
          >
            {/* Left — Headline + trust items */}
            <div>
              {/* Embossed headline */}
              <motion.h2
                id="cta-heading"
                variants={itemVariants}
                className="font-display leading-[1.06] tracking-[-0.025em] mb-5"
                style={{
                  fontSize: "clamp(30px, 4.5vw, 60px)",
                  color: "#ffffff",
                  /*
                   * EMBOSSED TEXT EFFECT:
                   * Light shadow above (from top-left light source) +
                   * Dark shadow below (from the raised surface casting down)
                   */
                  textShadow: `
                    0 1px 1px rgba(255,255,255,0.08),
                    0 -1px 2px rgba(0,0,0,0.70),
                    0 2px 16px rgba(0,87,184,0.20)
                  `,
                }}
              >
                Ready to transform{" "}
                <span
                  className="font-display italic"
                  style={{
                    color: C.goldLight,
                    textShadow: `
                      0 1px 1px rgba(255,255,255,0.12),
                      0 -1px 2px rgba(0,0,0,0.70),
                      0 2px 20px rgba(201,168,76,0.30)
                    `,
                  }}
                >
                  your care?
                </span>
              </motion.h2>

              {/* Subheadline */}
              <motion.p
                variants={itemVariants}
                className="text-[16px] lg:text-[17px] leading-[1.75] mb-8 max-w-[520px]"
                style={{ color: "rgba(255,255,255,0.58)" }}
              >
                Join 15,000+ patients who experience world-class medicine at
                Ethereal Clinic — where precision care meets genuine compassion,
                every single visit.
              </motion.p>

              {/* Trust badges row */}
              <motion.ul
                variants={itemVariants}
                className="flex flex-wrap gap-3"
                aria-label="Trust credentials"
              >
                {TRUST_ITEMS.map(({ Icon, label }) => (
                  <li key={label}>
                    <TrustBadge Icon={Icon} label={label} />
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Right — CTA panel (recessed) */}
            <motion.div variants={itemVariants}>
              <CTAPanel />
            </motion.div>
          </motion.div>

          {/* ── Bottom horizontal rule (engraved line) ─────── */}
          <div
            aria-hidden
            className="mt-12 lg:mt-16"
            style={{
              height: "1px",
              background: `linear-gradient(90deg,
                transparent,
                rgba(255,255,255,0.08) 20%,
                rgba(255,255,255,0.12) 50%,
                rgba(255,255,255,0.08) 80%,
                transparent
              )`,
              boxShadow: "0 1px 0 rgba(0,0,0,0.40)",
            }}
          />

          {/* ── Footer stat strip ──────────────────────────── */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap justify-center items-center gap-8 md:gap-14"
          >
            {[
              { value: "15K+",  label: "Patients" },
              { value: "120+",  label: "Specialists" },
              { value: "4.9★",  label: "Rating" },
              { value: "18 yr", label: "Excellence" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p
                  className="font-bold leading-none mb-1"
                  style={{
                    fontSize: "clamp(20px, 2.5vw, 28px)",
                    color: "#ffffff",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    textShadow: "0 1px 1px rgba(255,255,255,0.08), 0 -1px 2px rgba(0,0,0,0.70)",
                  }}
                >
                  {value}
                </p>
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.1em]"
                  style={{ color: "rgba(255,255,255,0.30)" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ RIVETED BADGE ════════════════════════ */
/**
 * Horizontal badge strip with a rivet-like aesthetic —
 * looks like it's bolted onto the metal surface.
 */
function RivetedBadge() {
  return (
    <div className="flex items-center gap-3">
      {/* Left rivet */}
      <Rivet />

      {/* Badge pill */}
      <div
        className="flex items-center gap-2 px-4 py-2 rounded-full"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.08),
            inset 0 -1px 0 rgba(0,0,0,0.30),
            0 2px 8px rgba(0,0,0,0.30)
          `,
        }}
      >
        <Sparkles size={12} style={{ color: C.goldLight }} aria-hidden />
        <span
          className="text-[11px] font-bold uppercase tracking-[0.12em]"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          Ethereal Clinic · Est. 2005
        </span>
      </div>

      {/* Decorative line */}
      <div
        className="flex-1 hidden sm:block"
        style={{
          height: "1px",
          background: `linear-gradient(90deg, rgba(255,255,255,0.08), transparent)`,
          boxShadow: "0 1px 0 rgba(0,0,0,0.20)",
        }}
        aria-hidden
      />

      {/* Right rivet */}
      <Rivet className="hidden sm:block" />
    </div>
  );
}

/** Single rivet — small metallic circle */
function Rivet({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`w-3 h-3 rounded-full flex-shrink-0 ${className ?? ""}`}
      style={{
        background: "linear-gradient(135deg, #1a3a6a 0%, #0a1e3a 100%)",
        border: "1px solid rgba(255,255,255,0.15)",
        boxShadow: `
          inset 0 1px 1px rgba(255,255,255,0.12),
          inset 0 -1px 1px rgba(0,0,0,0.50),
          0 2px 4px rgba(0,0,0,0.50)
        `,
      }}
    />
  );
}

/* ═══════════════════════ CTA PANEL ════════════════════════════ */
/**
 * Recessed inner panel — looks like it's been milled into the metal.
 * Contains the primary and secondary CTAs.
 *
 * Recessed effect: inset box-shadow pulls the surface DOWN,
 * creating the illusion of a cavity carved into the metal plaque.
 */
function CTAPanel() {
  return (
    <div
      className="rounded-[1.75rem] p-7 flex flex-col gap-4 min-w-[260px] max-w-[320px]"
      style={{
        /*
         * RECESSED PANEL — inset shadows create depth cavity:
         * 1. Top-left inset dark → casts from above-left light
         * 2. Bottom-right inset lighter → ambient fill from below
         * 3. Outer thin border → engraved edge definition
         */
        background: `
          linear-gradient(145deg, rgba(1,9,20,0.65) 0%, rgba(3,24,55,0.40) 100%)
        `,
        boxShadow: `
          inset 0 4px 12px rgba(0,0,0,0.70),
          inset 0 1px 3px  rgba(0,0,0,0.80),
          inset 0 -1px 0   rgba(255,255,255,0.05),
          0 1px 0 rgba(255,255,255,0.07)
        `,
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Panel label */}
      <p
        className="text-[10px] font-bold uppercase tracking-[0.14em] text-center"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        Begin Your Journey
      </p>

      {/* Engraved divider */}
      <div
        aria-hidden
        style={{
          height: "1px",
          background: "rgba(0,0,0,0.50)",
          boxShadow: "0 1px 0 rgba(255,255,255,0.05)",
        }}
      />

      {/* Primary — tactile button */}
      <TactileButton
        href="/book-appointment"
        label="Book Appointment"
        icon={<Calendar size={15} aria-hidden />}
        variant="primary"
      />

      {/* Secondary — call button */}
      <TactileButton
        href="tel:+18005553427"
        label="Call (800) 555-CARE"
        icon={<Phone size={14} aria-hidden />}
        variant="secondary"
      />

      {/* Ghost link */}
      <Link
        href="/services"
        className="flex items-center justify-center gap-1.5 text-[12px] font-bold transition-all duration-200 group hover:gap-2.5 py-1"
        style={{ color: "rgba(255,255,255,0.30)" }}
        aria-label="Explore our services"
      >
        Explore Services
        <ArrowRight
          size={12}
          className="group-hover:translate-x-0.5 transition-transform duration-200"
          aria-hidden
        />
      </Link>
    </div>
  );
}

/* ═══════════════════════ TACTILE BUTTON ═══════════════════════ */
/**
 * The hero of skeuomorphic interaction design.
 *
 * RAISED state (default):
 *   - Multi-layer drop shadow below (surface casting shadow)
 *   - Top specular highlight (shiny surface catching light from above)
 *   - Gradient from light top to darker bottom (physical convexity)
 *
 * HOVER state:
 *   - Shadow deepens (button lifts higher from surface)
 *   - Top highlight brightens (more light reflected)
 *   - Subtle scale-up (1.02)
 *
 * PRESSED state (via spring physics):
 *   - translateY(+2px) — button depresses INTO the surface
 *   - Shadow collapses to almost nothing (no gap between button and surface)
 *   - Top highlight disappears (no longer lifted to catch light)
 *   - Inset shadow appears (surface recessing under pressure)
 *   - Scale drops (1.0 → 0.98)
 */
interface TactileButtonProps {
  href:    string;
  label:   string;
  icon:    React.ReactNode;
  variant: "primary" | "secondary";
}

function TactileButton({ href, label, icon, variant }: TactileButtonProps) {
  const [pressed, setPressed] = useState(false);
  const reduced = useReducedMotion();

  const isPrimary = variant === "primary";

  /* Spring physics for press animation */
  const y     = useSpring(0, { stiffness: 700, damping: 30 });
  const scale = useSpring(1, { stiffness: 700, damping: 30 });

  const handlePress = useCallback(() => {
    if (reduced) return;
    setPressed(true);
    y.set(2);
    scale.set(0.975);
  }, [y, scale, reduced]);

  const handleRelease = useCallback(() => {
    if (reduced) return;
    setPressed(false);
    y.set(0);
    scale.set(1);
  }, [y, scale, reduced]);

  const baseStyle = isPrimary
    ? {
        background: `linear-gradient(170deg, ${C.blue} 0%, ${C.blueDark} 60%, #003378 100%)`,
        /* RAISED SHADOW STACK — 4 layers */
        boxShadow: pressed
          ? `
            0 1px 2px rgba(0,0,0,0.60),
            inset 0 1px 0 rgba(255,255,255,0.04),
            inset 0 -1px 0 rgba(0,0,0,0.40)
          `
          : `
            0 8px 20px rgba(0,40,120,0.60),
            0 4px 8px  rgba(0,40,120,0.50),
            0 2px 4px  rgba(0,0,0,0.50),
            0 1px 0    rgba(0,0,0,0.30),
            inset 0 1px 0 rgba(255,255,255,0.20),
            inset 0 -1px 0 rgba(0,0,0,0.30)
          `,
        color: "#ffffff",
        border: `1px solid rgba(0,50,140,0.80)`,
      }
    : {
        background: `linear-gradient(170deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)`,
        boxShadow: pressed
          ? `
            0 1px 2px rgba(0,0,0,0.50),
            inset 0 1px 0 rgba(255,255,255,0.03)
          `
          : `
            0 6px 16px rgba(0,0,0,0.50),
            0 3px 6px  rgba(0,0,0,0.40),
            0 1px 3px  rgba(0,0,0,0.35),
            inset 0 1px 0 rgba(255,255,255,0.12),
            inset 0 -1px 0 rgba(0,0,0,0.40)
          `,
        color: "rgba(255,255,255,0.72)",
        border: "1px solid rgba(255,255,255,0.12)",
      };

  return (
    <motion.div style={{ y, scale }}>
      <Link
        href={href}
        className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl text-[13px] font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400 select-none"
        style={{
          ...baseStyle,
          transition: "box-shadow 0.15s ease, border-color 0.15s ease",
          willChange: "transform",
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
        onMouseDown={handlePress}
        onMouseUp={handleRelease}
        onMouseLeave={handleRelease}
        onTouchStart={handlePress}
        onTouchEnd={handleRelease}
        aria-label={label}
      >
        {icon}
        {label}
      </Link>
    </motion.div>
  );
}

/* ═══════════════════════ TRUST BADGE ══════════════════════════ */
/**
 * Small trust credential pill — etched/embossed look.
 * Light border + subtle inner shadow gives a stamped-into-metal feel.
 */
function TrustBadge({
  Icon,
  label,
}: {
  Icon: React.ElementType;
  label: string;
}) {
  return (
    <div
      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow: `
          inset 0 1px 0 rgba(255,255,255,0.07),
          inset 0 -1px 0 rgba(0,0,0,0.30),
          0 2px 6px rgba(0,0,0,0.25)
        `,
      }}
    >
      <Icon
        size={12}
        style={{ color: C.tealLight, flexShrink: 0 }}
        aria-hidden
      />
      <span
        className="text-[11px] font-semibold"
        style={{ color: "rgba(255,255,255,0.52)" }}
      >
        {label}
      </span>
    </div>
  );
}