/**
 * MotionWrapper.tsx — Production Animation System
 * Ethereal Clinic · Next.js 14 · TypeScript · Framer Motion 11
 *
 * ─── EXPORTS ────────────────────────────────────────────────────────────────────
 *
 *  ENTRANCE ANIMATIONS
 *  ├── <FadeIn>           — fade + directional slide (up/down/left/right/none)
 *  ├── <BlurIn>           — blur-filter + opacity reveal  (premium feel)
 *  ├── <ScaleIn>          — scale + fade entrance
 *  ├── <SlideReveal>      — clip-path wipe reveal for headings
 *  └── <RotateIn>         — rotate + fade entrance for icons/badges
 *
 *  STAGGER SYSTEMS
 *  ├── <Stagger>          — orchestration parent (controls staggerChildren)
 *  └── <StaggerItem>      — child that inherits stagger variants
 *
 *  SCROLL-DRIVEN
 *  ├── <ParallaxLayer>    — translateY driven by scroll position
 *  └── <ScrollReveal>     — triggers once element enters viewport (hook form)
 *
 *  INTERACTIVE / HOVER
 *  ├── <MagneticElement>  — cursor-magnet effect for CTAs / icons
 *  ├── <TiltCard>         — 3-D perspective tilt on mouse move
 *  └── <PulseRing>        — animated ripple ring for live indicators
 *
 *  DATA DISPLAY
 *  └── <CountUp>          — spring-animated number counter (scroll-triggered)
 *
 *  LAYOUT / TRANSITIONS
 *  ├── <AnimatedGradientBorder> — card wrapper with animated conic gradient border
 *  └── <PageTransition>   — route-level fade + slide wrapper
 *
 *  HOOKS
 *  ├── useInViewTrigger   — returns { ref, inView } with config
 *  ├── useMousePosition   — live cursor x/y (for parallax / magnetic)
 *  └── useScrollProgress  — returns MotionValue<number> 0→1 page scroll
 *
 * ─── PERFORMANCE NOTES ──────────────────────────────────────────────────────────
 *  • Every animation respects prefers-reduced-motion via useReducedMotion()
 *  • Scroll-driven values use Framer Motion's driver (RAF, not scroll events)
 *  • All components use will-change: transform / opacity where appropriate
 *  • Spring configs chosen for 60fps on mid-range mobile hardware
 * ───────────────────────────────────────────────────────────────────────────────
 */

"use client";

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
  type CSSProperties,
  type ElementType,
} from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
  type Variants,
  type HTMLMotionProps,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/* ═══════════════════════ SHARED CONSTANTS ═════════════════════ */

/** Project-wide easing curve — matches Hero/Navbar/WhyChooseUs */
export const EASE_OUT  = [0.22, 1, 0.36, 1] as const;
export const EASE_IN   = [0.55, 0, 0.88, 0.25] as const;
export const EASE_BOTH = [0.45, 0, 0.15, 1] as const;

/** Fluid spring — natural, not bouncy */
export const SPRING_SMOOTH  = { type: "spring", stiffness: 200, damping: 30,  mass: 0.8  } as const;
/** Snappy spring — for micro-interactions, icon hovers */
export const SPRING_SNAPPY  = { type: "spring", stiffness: 420, damping: 28,  mass: 0.6  } as const;
/** Slow spring — for large layout shifts */
export const SPRING_SLOW    = { type: "spring", stiffness: 100, damping: 25,  mass: 1.2  } as const;

/* ═══════════════════════ HOOKS ════════════════════════════════ */

/* ── useInViewTrigger ──────────────────────────────────────────
   Returns a ref and inView boolean. Configurable margin & once.   */
export function useInViewTrigger(
  options: {
    margin?: string;  // rootMargin — e.g. "-15% 0px"
    once?: boolean;
    amount?: number | "some" | "all";
  } = {}
) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once:   options.once   ?? true,
    margin: (options.margin ?? "-10% 0px") as Parameters<typeof useInView>[1]["margin"],
    amount: options.amount ?? 0,
  });
  return { ref, inView };
}

/* ── useMousePosition ─────────────────────────────────────────
   Returns live { x, y } cursor coordinates relative to viewport. */
export function useMousePosition() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return { x, y };
}

/* ── useScrollProgress ────────────────────────────────────────
   Returns a MotionValue<number> that goes 0→1 as the page scrolls. */
export function useScrollProgress(): MotionValue<number> {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}

/* ═══════════════════════ ENTRANCE ANIMATIONS ══════════════════ */

/* ── FadeIn ────────────────────────────────────────────────────
   Core entrance component — directional fade + slide with spring. */

type Direction = "up" | "down" | "left" | "right" | "none";

const DIRECTION_MAP: Record<Direction, { x?: number; y?: number }> = {
  up:    { y: 28 },
  down:  { y: -28 },
  left:  { x: 28 },
  right: { x: -28 },
  none:  {},
};

export interface FadeInProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  direction?: Direction;
  once?: boolean;
  margin?: string;
  as?: ElementType;
}

export function FadeIn({
  children,
  className,
  style,
  delay = 0,
  duration = 0.65,
  direction = "up",
  once = true,
  margin = "-10% 0px",
}: FadeInProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const reduced = useReducedMotion();

  const initial = reduced
    ? { opacity: 0 }
    : { opacity: 0, ...DIRECTION_MAP[direction] };

  const animate = inView || reduced
    ? { opacity: 1, x: 0, y: 0 }
    : initial;

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
      style={{ willChange: "transform, opacity", ...style }}
    >
      {children}
    </motion.div>
  );
}

/* ── BlurIn ────────────────────────────────────────────────────
   Premium entrance: blur filter dissolves away as element appears.
   Used for hero headlines, section titles, key callouts.           */

export interface BlurInProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  blurAmount?: number;   // px — default 12
  yOffset?: number;      // subtle vertical drift — default 16
  once?: boolean;
  margin?: string;
}

export function BlurIn({
  children,
  className,
  style,
  delay = 0,
  duration = 0.8,
  blurAmount = 12,
  yOffset = 16,
  once = true,
  margin = "-10% 0px",
}: BlurInProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: `blur(${reduced ? 0 : blurAmount}px)`, y: reduced ? 0 : yOffset }}
      animate={
        inView || reduced
          ? { opacity: 1, filter: "blur(0px)", y: 0 }
          : { opacity: 0, filter: `blur(${blurAmount}px)`, y: yOffset }
      }
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
      style={{ willChange: "filter, opacity, transform", ...style }}
    >
      {children}
    </motion.div>
  );
}

/* ── ScaleIn ───────────────────────────────────────────────────
   Scale + fade. Great for cards, icons, badges, modal entrances.  */

export interface ScaleInProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  from?: number;   // initial scale — default 0.88
  once?: boolean;
  margin?: string;
}

export function ScaleIn({
  children,
  className,
  style,
  delay = 0,
  duration = 0.55,
  from = 0.88,
  once = true,
  margin = "-10% 0px",
}: ScaleInProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: reduced ? 1 : from }}
      animate={inView || reduced ? { opacity: 1, scale: 1 } : {}}
      transition={reduced ? { duration: 0.3 } : { ...SPRING_SMOOTH, delay }}
      className={className}
      style={{ willChange: "transform, opacity", ...style }}
    >
      {children}
    </motion.div>
  );
}

/* ── SlideReveal ───────────────────────────────────────────────
   Clip-path wipe reveal — the go-to for premium headline reveals.
   The text is fully rendered but clipped, then the clip animates.  */

export interface SlideRevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
  margin?: string;
}

const CLIP_MAP = {
  up:    { hidden: "inset(100% 0 0 0)",   visible: "inset(0% 0 0 0)"   },
  down:  { hidden: "inset(0 0 100% 0)",   visible: "inset(0 0 0% 0)"   },
  left:  { hidden: "inset(0 100% 0 0)",   visible: "inset(0 0% 0 0)"   },
  right: { hidden: "inset(0 0 0 100%)",   visible: "inset(0 0 0 0%)"   },
};

export function SlideReveal({
  children,
  className,
  style,
  delay = 0,
  duration = 0.75,
  direction = "up",
  once = true,
  margin = "-5% 0px",
}: SlideRevealProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const reduced = useReducedMotion();
  const clip    = CLIP_MAP[direction];

  return (
    <div ref={ref} className={cn("overflow-hidden", className)} style={style}>
      <motion.div
        initial={{ clipPath: reduced ? clip.visible : clip.hidden }}
        animate={inView || reduced ? { clipPath: clip.visible } : {}}
        transition={{ duration, delay, ease: EASE_OUT }}
        style={{ willChange: "clip-path" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── RotateIn ──────────────────────────────────────────────────
   Rotate + fade. Ideal for icons, badges, and accent elements.    */

export interface RotateInProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  degrees?: number;   // initial rotation — default -15
  once?: boolean;
  margin?: string;
}

export function RotateIn({
  children,
  className,
  style,
  delay = 0,
  degrees = -15,
  once = true,
  margin = "-10% 0px",
}: RotateInProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, rotate: reduced ? 0 : degrees, scale: 0.85 }}
      animate={inView || reduced ? { opacity: 1, rotate: 0, scale: 1 } : {}}
      transition={reduced ? { duration: 0.3 } : { ...SPRING_SNAPPY, delay }}
      className={className}
      style={{ willChange: "transform, opacity", ...style }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════ STAGGER SYSTEM ═══════════════════════ */

/* ── Stagger ───────────────────────────────────────────────────
   Orchestration parent. Triggers staggered reveal of children
   when the container scrolls into view.                           */

export interface StaggerProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  staggerDelay?: number;   // seconds between each child — default 0.08
  delayChildren?: number;  // initial delay before first child — default 0
  once?: boolean;
  margin?: string;
}

export function Stagger({
  children,
  className,
  style,
  staggerDelay = 0.08,
  delayChildren = 0,
  once = true,
  margin = "-10% 0px",
}: StaggerProps) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });

  const variants: Variants = {
    hidden:  {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={cn(className)}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ── StaggerItem ───────────────────────────────────────────────
   Child of <Stagger>. Inherits timing from parent orchestration.
   Supports blur, scale, and directional slide variants.           */

type StaggerVariant = "slideUp" | "slideLeft" | "scaleIn" | "blurIn" | "fadeIn";

const STAGGER_VARIANTS: Record<StaggerVariant, Variants> = {
  slideUp: {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0,
      transition: { duration: 0.6, ease: EASE_OUT } },
  },
  slideLeft: {
    hidden:  { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0,
      transition: { duration: 0.55, ease: EASE_OUT } },
  },
  scaleIn: {
    hidden:  { opacity: 0, scale: 0.88 },
    visible: { opacity: 1, scale: 1,
      transition: SPRING_SMOOTH },
  },
  blurIn: {
    hidden:  { opacity: 0, filter: "blur(10px)", y: 12 },
    visible: { opacity: 1, filter: "blur(0px)", y: 0,
      transition: { duration: 0.65, ease: EASE_OUT } },
  },
  fadeIn: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1,
      transition: { duration: 0.5, ease: EASE_OUT } },
  },
};

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: StaggerVariant;
}

export function StaggerItem({
  children,
  className,
  style,
  variant = "slideUp",
}: StaggerItemProps) {
  const reduced = useReducedMotion();

  // When reduced motion is preferred, skip animation entirely
  if (reduced) {
    return <div className={className} style={style}>{children}</div>;
  }

  return (
    <motion.div
      variants={STAGGER_VARIANTS[variant]}
      className={className}
      style={{ willChange: "transform, opacity, filter", ...style }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════ SCROLL-DRIVEN ════════════════════════ */

/* ── ParallaxLayer ─────────────────────────────────────────────
   Translates Y based on scroll position within the section.
   Positive speed = moves up faster (foreground)
   Negative speed = moves down slower (background depth)           */

export interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  speed?: number;   // multiplier — default 0.2 (subtle)
  direction?: "vertical" | "horizontal";
}

export function ParallaxLayer({
  children,
  className,
  style,
  speed = 0.2,
  direction = "vertical",
}: ParallaxLayerProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-speed * 80}px`, `${speed * 80}px`]
  );

  const translate = useSpring(rawTranslate, { stiffness: 80, damping: 20 });

  if (reduced) {
    return <div className={className} style={style}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{
        [direction === "vertical" ? "y" : "x"]: translate,
        willChange: "transform",
        ...style,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════ INTERACTIVE / HOVER ══════════════════ */

/* ── MagneticElement ───────────────────────────────────────────
   On hover, the element is subtly attracted toward the cursor.
   Classic premium interaction for CTAs and icon buttons.          */

export interface MagneticElementProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  strength?: number;   // pull strength — default 0.35
  as?: ElementType;
}

export function MagneticElement({
  children,
  className,
  style,
  strength = 0.35,
}: MagneticElementProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_SNAPPY);
  const springY = useSpring(y, SPRING_SNAPPY);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current || reduced) return;
      const rect   = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      x.set((e.clientX - centerX) * strength);
      y.set((e.clientY - centerY) * strength);
    },
    [x, y, strength, reduced]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY, willChange: "transform", ...style }}
      className={cn("relative inline-block", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

/* ── TiltCard ──────────────────────────────────────────────────
   3-D perspective tilt effect driven by cursor position inside card.
   Wrap a card with this for a premium depth-parallax hover effect. */

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  maxTilt?: number;        // max degrees of tilt — default 8
  glareOpacity?: number;   // 0–1 glare overlay — default 0.08
  perspective?: number;    // CSS perspective px — default 1000
}

export function TiltCard({
  children,
  className,
  style,
  maxTilt = 8,
  glareOpacity = 0.08,
  perspective = 1000,
}: TiltCardProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX  = useMotionValue(50);
  const glareY  = useMotionValue(50);

  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current || reduced) return;
      const rect    = ref.current.getBoundingClientRect();
      const relX    = (e.clientX - rect.left) / rect.width;
      const relY    = (e.clientY - rect.top)  / rect.height;
      rotateY.set((relX - 0.5) *  maxTilt * 2);
      rotateX.set((relY - 0.5) * -maxTilt * 2);
      glareX.set(relX * 100);
      glareY.set(relY * 100);
    },
    [rotateX, rotateY, glareX, glareY, maxTilt, reduced]
  );

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  }, [rotateX, rotateY, glareX, glareY]);

  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,${glareOpacity}), transparent 60%)`
  );

  if (reduced) {
    return <div className={className} style={style}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn("relative", className)}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformPerspective: perspective,
        transformStyle: "preserve-3d",
        willChange: "transform",
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {/* Glare overlay — pointer-events:none so it doesn't block clicks */}
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-[inherit] pointer-events-none"
        style={{ background: glareBackground }}
      />
    </motion.div>
  );
}

/* ── PulseRing ─────────────────────────────────────────────────
   Animated expanding ring — for "live" indicators, status dots,
   emergency availability chips.                                   */

export interface PulseRingProps {
  color?: string;   // CSS color — default teal
  size?: number;    // dot diameter px — default 10
  className?: string;
  ringCount?: number;   // number of rings — 1 or 2
}

export function PulseRing({
  color = "#0097a7",
  size = 10,
  className,
  ringCount = 2,
}: PulseRingProps) {
  const reduced = useReducedMotion();

  return (
    <span
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size * 3, height: size * 3 }}
      role="status"
      aria-label="Live indicator"
    >
      {/* Expanding rings */}
      {!reduced &&
        Array.from({ length: ringCount }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: color, opacity: 0 }}
            animate={{
              scale:   [1, 2.6 + i * 0.6],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 2,
              delay:    i * 0.7,
              repeat:   Infinity,
              ease:     "easeOut",
            }}
          />
        ))
      }
      {/* Core dot */}
      <span
        className="relative rounded-full flex-shrink-0"
        style={{ width: size, height: size, backgroundColor: color }}
      />
    </span>
  );
}

/* ═══════════════════════ DATA DISPLAY ═════════════════════════ */

/* ── CountUp ───────────────────────────────────────────────────
   Spring-animated number counter. Triggers when scrolled into view.
   Supports suffix ("+", "K", "%") and prefix ("$", "#").         */

export interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;       // animation duration in seconds
  decimals?: number;       // decimal places — default 0
  prefix?: string;         // e.g. "$", "#"
  suffix?: string;         // e.g. "+", "K", "%"
  className?: string;
  style?: CSSProperties;
  once?: boolean;
  margin?: string;
}

export function CountUp({
  to,
  from = 0,
  duration = 1.8,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  style,
  once = true,
  margin = "-10% 0px",
}: CountUpProps) {
  const ref       = useRef<HTMLSpanElement>(null);
  const inView    = useInView(ref, { once, margin: margin as Parameters<typeof useInView>[1]["margin"] });
  const reduced   = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? to : from);

  const motionVal = useMotionValue(reduced ? to : from);
  const spring    = useSpring(motionVal, {
    stiffness: 60,
    damping:   18,
    mass:      0.8,
  });

  // Sync display state from spring value
  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      setDisplay(parseFloat(v.toFixed(decimals)));
    });
    return unsub;
  }, [spring, decimals]);

  // Start animation when in view
  useEffect(() => {
    if (inView && !reduced) {
      motionVal.set(to);
    }
  }, [inView, reduced, motionVal, to]);

  return (
    <span ref={ref} className={className} style={style} aria-label={`${prefix}${to}${suffix}`}>
      {prefix}
      {display.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

/* ═══════════════════════ LAYOUT / WRAPPERS ════════════════════ */

/* ── AnimatedGradientBorder ────────────────────────────────────
   Card wrapper with a slowly rotating conic-gradient border.
   Great for featured cards, pricing plans, and CTA sections.      */

export interface AnimatedGradientBorderProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Border thickness in px — default 1.5 */
  borderWidth?: number;
  /** Border radius string — default "1.5rem" */
  radius?: string;
  /** Gradient colors — default blue → teal → blue */
  colors?: [string, string, string];
  /** Animation duration in seconds — default 4 */
  speed?: number;
  /** Inner card background */
  innerBg?: string;
}

export function AnimatedGradientBorder({
  children,
  className,
  style,
  borderWidth = 1.5,
  radius = "1.5rem",
  colors = ["#0057b8", "#0097a7", "#0057b8"],
  speed = 4,
  innerBg = "#ffffff",
}: AnimatedGradientBorderProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("relative p-[1px] overflow-hidden", className)}
      style={{ borderRadius: radius, ...style }}
      animate={
        reduced ? undefined : { "--angle": ["0deg", "360deg"] } as React.CSSProperties
      }
      transition={reduced ? undefined : { duration: speed, repeat: Infinity, ease: "linear" }}
    >
      {/* Animated conic gradient border */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          borderRadius: radius,
          background: reduced
            ? `conic-gradient(${colors[0]}, ${colors[1]}, ${colors[2]})`
            : `conic-gradient(from var(--angle, 0deg), ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[0]})`,
          padding: borderWidth,
        }}
      />
      {/* Inner content */}
      <div
        className="relative z-10 h-full w-full"
        style={{ borderRadius: `calc(${radius} - ${borderWidth}px)`, background: innerBg }}
      >
        {children}
      </div>
    </motion.div>
  );
}

/* ── PageTransition ────────────────────────────────────────────
   Route-level wrapper. Wrap the `{children}` in your layout with
   this to get smooth page-to-page crossfades with a slide.        */

export interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* ── TextShimmer ────────────────────────────────────────────────
   Animated shimmer highlight sweeps across text.
   Ideal for loading states, live indicators, premium labels.      */

export interface TextShimmerProps {
  children: ReactNode;
  className?: string;
  /** Shimmer highlight color — default rgba(255,255,255,0.6) */
  shimmerColor?: string;
  /** Base text color */
  baseColor?: string;
  duration?: number;
}

export function TextShimmer({
  children,
  className,
  shimmerColor = "rgba(255,255,255,0.75)",
  baseColor = "#0057b8",
  duration = 2.2,
}: TextShimmerProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <span className={className} style={{ color: baseColor }}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      className={cn("relative inline-block", className)}
      style={{
        background: `linear-gradient(105deg, ${baseColor} 40%, ${shimmerColor} 50%, ${baseColor} 60%)`,
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
      animate={{ backgroundPosition: ["200% center", "-200% center"] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {children}
    </motion.span>
  );
}

/* ─── Re-exports from Framer Motion for convenience ──────────── */
export {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
};
export type { Variants, HTMLMotionProps, MotionValue };