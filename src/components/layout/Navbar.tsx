"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Primary Care", href: "/services#primary-care" },
      { label: "Specialized Treatments", href: "/services#specialized" },
      { label: "Urgent Care", href: "/services#urgent-care" },
    ],
  },
  { label: "Find a Doctor", href: "/find-a-doctor" },
  { label: "Our Experts", href: "/our-experts" },
  { label: "Health Tips", href: "/health-tips" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-[0px_8px_30px_rgba(25,28,29,0.08)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00478d] to-[#005eb8] flex items-center justify-center shadow-lg">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 2C8 2 4 5 4 8.5C4 10.433 5.79 12 8 12C10.21 12 12 10.433 12 8.5C12 5 8 2 8 2Z"
                  fill="white"
                  opacity="0.9"
                />
                <rect x="7" y="11" width="2" height="3" rx="1" fill="white" />
              </svg>
            </div>
            <span className="font-manrope font-bold text-[#00478d] text-base tracking-tight">
              Ethereal Clinic
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                      pathname === link.href
                        ? "text-[#00478d] bg-[#d6e3ff]/50 font-semibold"
                        : "text-[#424752] hover:text-[#00478d] hover:bg-[#d6e3ff]/30"
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={cn(
                        "transition-transform duration-200",
                        activeDropdown === link.label ? "rotate-180" : ""
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl shadow-[0px_20px_40px_rgba(25,28,29,0.12)] border border-[#e7e8e9] overflow-hidden"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex items-center px-4 py-3 text-sm text-[#424752] hover:text-[#00478d] hover:bg-[#f3f4f5] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                    pathname === link.href
                      ? "text-[#00478d] bg-[#d6e3ff]/50 font-semibold"
                      : "text-[#424752] hover:text-[#00478d] hover:bg-[#d6e3ff]/30"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 text-sm text-[#416371] hover:text-[#00478d] transition-colors font-medium"
            >
              <Phone size={15} />
              (123) 456-7890
            </a>
            <Link
              href="/book-appointment"
              className="bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 hover:shadow-lg transition-all duration-200 active:scale-95"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-[#191c1d] hover:bg-[#edeeef] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#e7e8e9] overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-[#00478d] bg-[#d6e3ff]/50 font-semibold"
                      : "text-[#424752] hover:text-[#00478d] hover:bg-[#f3f4f5]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#e7e8e9] mt-2">
                <Link
                  href="/book-appointment"
                  className="block w-full text-center bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-6 py-3 rounded-xl text-sm font-semibold"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
