/**
 * Navbar.tsx — Premium Healthcare Navigation
 * Matches Hero.tsx design system · Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
 *
 * ─── FONT REQUIREMENT (in app/layout.tsx) ──────────────────────────────────────
 * Same as Hero — Plus Jakarta Sans + DM Serif Display via next/font/google
 * ───────────────────────────────────────────────────────────────────────────────
 */

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Heart,
  Stethoscope,
  Zap,
  Calendar,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ═══════════════════════ DESIGN TOKENS ════════════════════════ */
// Mirrors Hero.tsx — one source of truth
const C = {
  navy:      "#021d3d",
  blue:      "#0057b8",
  blueDark:  "#004292",
  teal:      "#0097a7",
  surface:   "#f4f8fd",
  muted:     "#425674",
  hint:      "#8899b4",
  border:    "rgba(2,29,61,0.09)",
  glass:     "rgba(255,255,255,0.88)",
};

/* ═══════════════════════ NAV DATA ═════════════════════════════ */
type NavChild = {
  label: string;
  href: string;
  description: string;
  Icon: React.ElementType;
};

type NavLink = {
  label: string;
  href: string;
  children?: NavChild[];
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Primary Care",
        href: "/services#primary-care",
        description: "Comprehensive everyday health",
        Icon: Heart,
      },
      {
        label: "Specialized Treatments",
        href: "/services#specialized",
        description: "Expert multidisciplinary care",
        Icon: Stethoscope,
      },
      {
        label: "Urgent Care",
        href: "/services#urgent-care",
        description: "Walk-in, no appointment needed",
        Icon: Zap,
      },
      {
        label: "Preventive Health",
        href: "/services#preventive",
        description: "Screenings, vaccines & wellness",
        Icon: ShieldCheck,
      },
    ],
  },
  { label: "Find a Doctor", href: "/find-a-doctor" },
  { label: "Our Experts",   href: "/our-experts"   },
  { label: "Health Tips",   href: "/health-tips"   },
];

/* ═══════════════════════ ANIMATION VARIANTS ═══════════════════ */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const dropdownVariants = {
  hidden:  { opacity: 0, y: 10, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.18, ease: EASE_OUT } },
  exit:    { opacity: 0, y: 8,  scale: 0.97,
    transition: { duration: 0.12 } },
};

const mobileMenuVariants = {
  hidden:  { opacity: 0, height: 0   },
  visible: { opacity: 1, height: "auto",
    transition: { duration: 0.32, ease: EASE_OUT } },
  exit:    { opacity: 0, height: 0,
    transition: { duration: 0.22, ease: EASE_OUT } },
};

const mobileItemVariants = {
  hidden:  { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.045, duration: 0.28, ease: EASE_OUT },
  }),
};

/* ═══════════════════════ ROOT COMPONENT ═══════════════════════ */
export default function Navbar() {
  const [scrolled,        setScrolled]        = useState(false);
  const [mobileOpen,      setMobileOpen]      = useState(false);
  const [activeDropdown,  setActiveDropdown]  = useState<string | null>(null);
  const [mobileExpanded,  setMobileExpanded]  = useState<string | null>(null);
  const dropdownTimer                         = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname                              = usePathname();

  /* ── Scroll detection ──────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Close everything on route change ──────────────────────── */
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setMobileExpanded(null);
  }, [pathname]);

  /* ── Close mobile menu on ESC ──────────────────────────────── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMobileOpen(false); setActiveDropdown(null); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* ── Lock body scroll when mobile menu is open ─────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  /* ── Hover helpers with debounce ────────────────────────────── */
  const openDropdown = useCallback((label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setActiveDropdown(label);
  }, []);

  const closeDropdown = useCallback(() => {
    dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  }, []);

  /* ── Derived scrolled styles ────────────────────────────────── */
  const navBg = scrolled
    ? `${C.glass}`
    : "transparent";
  const navBorder = scrolled
    ? `1px solid ${C.border}`
    : "1px solid transparent";
  const navShadow = scrolled
    ? "0 8px 32px rgba(2,29,61,0.08)"
    : "none";

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: navBg,
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: navBorder,
          boxShadow: navShadow,
          transition: "background 0.3s, border-color 0.3s, box-shadow 0.3s",
        }}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-[64px] lg:h-[72px]">

            {/* ══ Logo ══════════════════════════════════════════ */}
            <Logo />

            {/* ══ Desktop nav links ═════════════════════════════ */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Desktop nav">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <DesktopDropdown
                    key={link.label}
                    link={link}
                    pathname={pathname}
                    isOpen={activeDropdown === link.label}
                    onOpen={() => openDropdown(link.label)}
                    onClose={closeDropdown}
                  />
                ) : (
                  <DesktopLink
                    key={link.label}
                    link={link}
                    pathname={pathname}
                  />
                )
              )}
            </nav>

            {/* ══ Desktop CTA cluster ═══════════════════════════ */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+18005553427"
                className="flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-200"
                style={{ color: C.muted }}
                onMouseEnter={e => (e.currentTarget.style.color = C.blue)}
                onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
              >
                <Phone size={14} />
                (800) 555-CARE
              </a>
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 text-[13px] font-bold text-white px-5 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
                  boxShadow: `0 4px 14px rgba(0,87,184,0.34)`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 8px 24px rgba(0,87,184,0.46)`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 4px 14px rgba(0,87,184,0.34)`;
                }}
              >
                <Calendar size={13} />
                Book Appointment
              </Link>
            </div>

            {/* ══ Mobile hamburger ══════════════════════════════ */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-colors duration-200"
              style={{
                background: mobileOpen ? `${C.blue}12` : "transparent",
                border: `1px solid ${mobileOpen ? C.blue + "28" : "transparent"}`,
                color: C.navy,
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ══ Mobile drawer ═════════════════════════════════════ */}
        <AnimatePresence>
          {mobileOpen && (
            <MobileMenu
              links={NAV_LINKS}
              pathname={pathname}
              expanded={mobileExpanded}
              onExpand={setMobileExpanded}
            />
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── Mobile backdrop ──────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "rgba(2,29,61,0.28)", backdropFilter: "blur(4px)" }}
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ═══════════════════════ LOGO ═════════════════════════════════ */
function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 group flex-shrink-0"
      aria-label="Ethereal Clinic — Home"
    >
      {/* Medical cross icon */}
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-shadow duration-200 group-hover:shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
          boxShadow: `0 4px 12px rgba(0,87,184,0.32)`,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          {/* Plus/cross — classic medical */}
          <rect x="7.5" y="2" width="3" height="14" rx="1.5" fill="white" />
          <rect x="2" y="7.5" width="14" height="3" rx="1.5" fill="white" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="leading-none">
        <span
          className="block text-[15px] font-bold tracking-tight transition-colors duration-200 group-hover:opacity-80"
          style={{ color: C.navy, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Ethereal
        </span>
        <span
          className="block text-[10px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: C.teal }}
        >
          Clinic
        </span>
      </div>
    </Link>
  );
}

/* ═══════════════════════ DESKTOP LINK ═════════════════════════ */
function DesktopLink({ link, pathname }: { link: NavLink; pathname: string }) {
  const active = pathname === link.href;
  return (
    <Link
      href={link.href}
      className="relative px-4 py-2 rounded-xl text-[13.5px] font-semibold transition-all duration-200"
      style={{
        color: active ? C.blue : C.muted,
        background: active ? `${C.blue}10` : "transparent",
      }}
      onMouseEnter={e => {
        if (!active) {
          (e.currentTarget as HTMLElement).style.color = C.blue;
          (e.currentTarget as HTMLElement).style.background = `${C.blue}09`;
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          (e.currentTarget as HTMLElement).style.color = C.muted;
          (e.currentTarget as HTMLElement).style.background = "transparent";
        }
      }}
    >
      {link.label}
      {active && (
        <span
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
          style={{ background: C.blue }}
        />
      )}
    </Link>
  );
}

/* ═══════════════════════ DESKTOP DROPDOWN ═════════════════════ */
function DesktopDropdown({
  link,
  pathname,
  isOpen,
  onOpen,
  onClose,
}: {
  link: NavLink;
  pathname: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const active =
    pathname === link.href ||
    (link.children?.some((c) => pathname.startsWith(c.href)) ?? false);

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        className="flex items-center gap-1 px-4 py-2 rounded-xl text-[13.5px] font-semibold transition-all duration-200"
        style={{
          color: active || isOpen ? C.blue : C.muted,
          background: active || isOpen ? `${C.blue}10` : "transparent",
        }}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {link.label}
        <ChevronDown
          size={13}
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="dropdown"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full left-0 mt-2 z-50"
            style={{ minWidth: "300px" }}
            onMouseEnter={onOpen}
            onMouseLeave={onClose}
          >
            {/* Arrow pointer */}
            <div
              className="absolute -top-1.5 left-6 w-3 h-3 rotate-45"
              style={{
                background: "white",
                border: `1px solid ${C.border}`,
                borderBottom: "none",
                borderRight: "none",
              }}
            />

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "white",
                border: `1px solid ${C.border}`,
                boxShadow: "0 20px 48px rgba(2,29,61,0.13)",
              }}
            >
              {/* Dropdown header */}
              <div
                className="px-5 pt-4 pb-3"
                style={{ borderBottom: `1px solid ${C.border}` }}
              >
                <p
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: C.hint }}
                >
                  Our Services
                </p>
              </div>

              {/* Service items */}
              <div className="p-2">
                {link.children?.map((child) => (
                  <DropdownItem key={child.href} item={child} pathname={pathname} />
                ))}
              </div>

              {/* Footer CTA */}
              <div
                className="px-4 py-3"
                style={{ borderTop: `1px solid ${C.border}`, background: `${C.blue}04` }}
              >
                <Link
                  href="/services"
                  className="flex items-center justify-between text-[12px] font-bold transition-colors duration-200 group"
                  style={{ color: C.blue }}
                >
                  <span>View all services</span>
                  <ArrowRight
                    size={13}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════ DROPDOWN ITEM ════════════════════════ */
function DropdownItem({
  item,
  pathname,
}: {
  item: NavChild;
  pathname: string;
}) {
  const active = pathname === item.href;
  return (
    <Link
      href={item.href}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group"
      style={{
        background: active ? `${C.blue}08` : "transparent",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background = `${C.blue}07`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background =
          active ? `${C.blue}08` : "transparent";
      }}
    >
      {/* Icon */}
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-150"
        style={{
          background: active ? `${C.blue}14` : `${C.blue}09`,
        }}
      >
        <item.Icon size={15} style={{ color: C.blue }} />
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p
          className="text-[13px] font-bold leading-tight"
          style={{ color: active ? C.blue : C.navy }}
        >
          {item.label}
        </p>
        <p className="text-[11px] mt-0.5 truncate" style={{ color: C.hint }}>
          {item.description}
        </p>
      </div>

      {/* Arrow */}
      <ArrowRight
        size={12}
        className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-150"
        style={{ color: C.blue }}
      />
    </Link>
  );
}

/* ═══════════════════════ MOBILE MENU ══════════════════════════ */
function MobileMenu({
  links,
  pathname,
  expanded,
  onExpand,
}: {
  links: NavLink[];
  pathname: string;
  expanded: string | null;
  onExpand: (label: string | null) => void;
}) {
  return (
    <motion.div
      key="mobile-menu"
      variants={mobileMenuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="lg:hidden overflow-hidden"
      style={{
        background: "white",
        borderTop: `1px solid ${C.border}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 pb-5">

        {/* Nav links */}
        <nav className="flex flex-col gap-0.5 mb-4" aria-label="Mobile nav">
          {links.map((link, i) =>
            link.children ? (
              <MobileAccordion
                key={link.label}
                link={link}
                pathname={pathname}
                index={i}
                isExpanded={expanded === link.label}
                onToggle={() =>
                  onExpand(expanded === link.label ? null : link.label)
                }
              />
            ) : (
              <motion.div
                key={link.label}
                custom={i}
                variants={mobileItemVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={link.href}
                  className="flex items-center px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors duration-150"
                  style={{
                    color: pathname === link.href ? C.blue : C.navy,
                    background: pathname === link.href ? `${C.blue}08` : "transparent",
                  }}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: C.blue }}
                    />
                  )}
                </Link>
              </motion.div>
            )
          )}
        </nav>

        {/* Divider */}
        <div className="h-px mb-4" style={{ background: C.border }} />

        {/* Phone row */}
        <motion.div
          custom={links.length}
          variants={mobileItemVariants}
          initial="hidden"
          animate="visible"
        >
          <a
            href="tel:+18005553427"
            className="flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors duration-150"
            style={{ color: C.muted }}
            onMouseEnter={e => (e.currentTarget.style.background = `${C.blue}07`)}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: `${C.blue}10` }}
            >
              <Phone size={14} style={{ color: C.blue }} />
            </div>
            <div>
              <p className="text-[13px] font-bold" style={{ color: C.navy }}>
                (800) 555-CARE
              </p>
              <p className="text-[11px]" style={{ color: C.hint }}>
                Available 24/7
              </p>
            </div>
          </a>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          custom={links.length + 1}
          variants={mobileItemVariants}
          initial="hidden"
          animate="visible"
        >
          <Link
            href="/book-appointment"
            className="flex items-center justify-center gap-2 w-full text-[15px] font-bold text-white py-4 rounded-xl transition-all duration-200 active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
              boxShadow: `0 4px 16px rgba(0,87,184,0.35)`,
            }}
          >
            <Calendar size={15} />
            Book Appointment
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════ MOBILE ACCORDION ═════════════════════ */
function MobileAccordion({
  link,
  pathname,
  index,
  isExpanded,
  onToggle,
}: {
  link: NavLink;
  pathname: string;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const active =
    pathname === link.href ||
    (link.children?.some((c) => pathname.startsWith(c.href)) ?? false);

  return (
    <motion.div
      custom={index}
      variants={mobileItemVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Accordion trigger */}
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors duration-150"
        style={{
          color: active || isExpanded ? C.blue : C.navy,
          background: isExpanded ? `${C.blue}07` : "transparent",
        }}
        aria-expanded={isExpanded}
      >
        {link.label}
        <ChevronDown
          size={16}
          style={{
            color: C.hint,
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.25s ease",
          }}
        />
      </button>

      {/* Accordion body */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1,
              transition: { duration: 0.25, ease: EASE_OUT } }}
            exit={{ height: 0, opacity: 0,
              transition: { duration: 0.18 } }}
            className="overflow-hidden"
          >
            <div className="ml-4 pl-4 py-2 flex flex-col gap-0.5"
              style={{ borderLeft: `2px solid ${C.blue}18` }}
            >
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-150"
                  style={{
                    color: pathname === child.href ? C.blue : C.muted,
                    background: pathname === child.href ? `${C.blue}08` : "transparent",
                  }}
                  onMouseEnter={e => {
                    if (pathname !== child.href)
                      (e.currentTarget as HTMLElement).style.background = `${C.blue}05`;
                  }}
                  onMouseLeave={e => {
                    if (pathname !== child.href)
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {/* Small icon */}
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${C.blue}10` }}
                  >
                    <child.Icon size={13} style={{ color: C.blue }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold leading-tight">
                      {child.label}
                    </p>
                    <p className="text-[11px] truncate" style={{ color: C.hint }}>
                      {child.description}
                    </p>
                  </div>
                </Link>
              ))}

              {/* View all link */}
              <Link
                href="/services"
                className="flex items-center gap-1.5 px-3 py-2 text-[12px] font-bold transition-colors duration-150"
                style={{ color: C.blue }}
              >
                View all services
                <ArrowRight size={12} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}