/**
 * FindDoctorClient.tsx — Premium Doctor Discovery Interface
 * Ethereal Clinic · Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
 *
 * ─── ARCHITECTURE ───────────────────────────────────────────────────────────────
 *  Layout:    Hero search panel → sticky sidebar filters + results grid (desktop)
 *             Collapsible filter drawer (mobile)
 *  State:     All filter state in a single `filters` object via useReducer
 *  Perf:      Debounced search (300ms), useMemo for filtered set, lazy images
 *  Motion:    Skeleton shimmer, staggered card entrance, filter drawer slide
 *  a11y:      ARIA roles, labelled inputs, keyboard nav, focus rings
 * ────────────────────────────────────────────────────────────────────────────────
 */

"use client";

import {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useRef,
  useReducer,
  useId,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  Search,
  Star,
  MapPin,
  Clock,
  Calendar,
  Filter,
  X,
  ChevronDown,
  LayoutGrid,
  List,
  SlidersHorizontal,
  Languages,
  Briefcase,
  User,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  AlertCircle,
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
  borderMd: "rgba(2,29,61,0.14)",
} as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* ═══════════════════════ TYPES ════════════════════════════════ */
type ViewMode  = "grid" | "list";
type SortKey   = "best_match" | "rating" | "reviews" | "name" | "experience";
type Gender    = "any" | "male" | "female";

interface FilterState {
  query:        string;
  specialty:    string;
  location:     string;
  gender:       Gender;
  language:     string;
  experience:   number;   // minimum years, 0 = any
  availableOnly: boolean;
}

type FilterAction =
  | { type: "SET_QUERY";          payload: string }
  | { type: "SET_SPECIALTY";      payload: string }
  | { type: "SET_LOCATION";       payload: string }
  | { type: "SET_GENDER";         payload: Gender }
  | { type: "SET_LANGUAGE";       payload: string }
  | { type: "SET_EXPERIENCE";     payload: number }
  | { type: "TOGGLE_AVAILABLE" }
  | { type: "RESET" };

const INITIAL_FILTERS: FilterState = {
  query:         "",
  specialty:     "All Specialties",
  location:      "All Locations",
  gender:        "any",
  language:      "Any Language",
  experience:    0,
  availableOnly: false,
};

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case "SET_QUERY":        return { ...state, query:        action.payload };
    case "SET_SPECIALTY":    return { ...state, specialty:    action.payload };
    case "SET_LOCATION":     return { ...state, location:     action.payload };
    case "SET_GENDER":       return { ...state, gender:       action.payload };
    case "SET_LANGUAGE":     return { ...state, language:     action.payload };
    case "SET_EXPERIENCE":   return { ...state, experience:   action.payload };
    case "TOGGLE_AVAILABLE": return { ...state, availableOnly: !state.availableOnly };
    case "RESET":            return INITIAL_FILTERS;
    default:                 return state;
  }
}

interface Doctor {
  id:           string;
  name:         string;
  title:        string;
  specialty:    string;
  department:   string;
  rating:       number;
  reviews:      number;
  location:     string;
  experience:   number;    // years
  availableToday: boolean;
  nextAvailable:  string;
  image:        string;
  bio:          string;
  languages:    string[];
  gender:       "male" | "female";
  accent:       string;   // hex for specialty color accent
  verified:     boolean;
  consultFee:   string;
}

/* ═══════════════════════ STATIC DATA ══════════════════════════ */
const SPECIALTIES = [
  "All Specialties",
  "Primary Care",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Integrative Medicine",
  "Urgent Care",
  "Dermatology",
  "Oncology",
];

const LOCATIONS = [
  "All Locations",
  "Main Campus",
  "West Wing",
  "Sports Medicine Wing",
  "Wellness Center",
  "Children's Pavilion",
  "East Outpatient",
];

const LANGUAGES = [
  "Any Language",
  "English",
  "Spanish",
  "French",
  "Hindi",
  "Mandarin",
  "Tamil",
  "Twi",
];

const EXPERIENCE_OPTIONS = [
  { label: "Any experience",  value: 0  },
  { label: "5+ years",        value: 5  },
  { label: "10+ years",       value: 10 },
  { label: "15+ years",       value: 15 },
  { label: "20+ years",       value: 20 },
];

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: "Best Match",      value: "best_match"  },
  { label: "Highest Rated",   value: "rating"      },
  { label: "Most Reviewed",   value: "reviews"     },
  { label: "Most Experienced",value: "experience"  },
  { label: "Name (A–Z)",      value: "name"        },
];

/** Specialty → accent color */
const SPECIALTY_ACCENT: Record<string, string> = {
  "Cardiology":           "#dc2626",
  "Neurology":            "#7c3aed",
  "Orthopedics":          "#ea580c",
  "Pediatrics":           "#059669",
  "Integrative Medicine": "#0097a7",
  "Urgent Care":          "#d97706",
  "Primary Care":         "#0057b8",
  "Dermatology":          "#db2777",
  "Oncology":             "#64748b",
};

const getAccent = (s: string) => SPECIALTY_ACCENT[s] ?? C.blue;

const DOCTORS: Doctor[] = [
  {
    id: "amelia-carter",
    name: "Dr. Amelia Carter",
    title: "MD, FACC",
    specialty: "Cardiology",
    department: "Heart & Vascular",
    rating: 4.9,
    reviews: 312,
    location: "Main Campus",
    experience: 15,
    availableToday: true,
    nextAvailable: "Today · 11:30 AM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    bio: "Board-certified cardiologist with 15 years of experience in interventional cardiology and advanced heart failure management.",
    languages: ["English", "Spanish"],
    gender: "female",
    accent: getAccent("Cardiology"),
    verified: true,
    consultFee: "$180",
  },
  {
    id: "james-okafor",
    name: "Dr. James Okafor",
    title: "MD, PhD",
    specialty: "Neurology",
    department: "Neuroscience",
    rating: 4.8,
    reviews: 245,
    location: "West Wing",
    experience: 12,
    availableToday: false,
    nextAvailable: "Tomorrow · 9:00 AM",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    bio: "Leading neurologist specializing in movement disorders, stroke recovery, and cognitive neurology with published research in top journals.",
    languages: ["English", "French"],
    gender: "male",
    accent: getAccent("Neurology"),
    verified: true,
    consultFee: "$220",
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair",
    title: "MD, MPH",
    specialty: "Primary Care",
    department: "Family Medicine",
    rating: 5.0,
    reviews: 428,
    location: "Main Campus",
    experience: 18,
    availableToday: true,
    nextAvailable: "Today · 2:00 PM",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    bio: "Holistic primary care physician focused on preventive medicine, women's health, and long-term wellness planning for all ages.",
    languages: ["English", "Hindi", "Tamil"],
    gender: "female",
    accent: getAccent("Primary Care"),
    verified: true,
    consultFee: "$120",
  },
  {
    id: "marcus-webb",
    name: "Dr. Marcus Webb",
    title: "MD, FAAOS",
    specialty: "Orthopedics",
    department: "Musculoskeletal",
    rating: 4.9,
    reviews: 187,
    location: "Sports Medicine Wing",
    experience: 14,
    availableToday: true,
    nextAvailable: "Today · 4:30 PM",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80",
    bio: "Orthopedic surgeon with expertise in minimally invasive joint reconstruction and sports injury rehabilitation for elite athletes.",
    languages: ["English"],
    gender: "male",
    accent: getAccent("Orthopedics"),
    verified: true,
    consultFee: "$200",
  },
  {
    id: "sophia-chen",
    name: "Dr. Sophia Chen",
    title: "MD, LAc",
    specialty: "Integrative Medicine",
    department: "Wellness Center",
    rating: 4.9,
    reviews: 203,
    location: "Wellness Center",
    experience: 20,
    availableToday: false,
    nextAvailable: "Monday · 10:00 AM",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&q=80",
    bio: "Pioneer in integrative oncology and mind-body medicine, bridging conventional and holistic therapeutic approaches with 20 years of practice.",
    languages: ["English", "Mandarin"],
    gender: "female",
    accent: getAccent("Integrative Medicine"),
    verified: true,
    consultFee: "$160",
  },
  {
    id: "kwame-asante",
    name: "Dr. Kwame Asante",
    title: "MD, FAAP",
    specialty: "Pediatrics",
    department: "Children's Health",
    rating: 4.8,
    reviews: 356,
    location: "Children's Pavilion",
    experience: 11,
    availableToday: true,
    nextAvailable: "Today · 3:15 PM",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    bio: "Pediatric specialist with deep expertise in developmental medicine, childhood immunology, and family-centered care for newborns to teens.",
    languages: ["English", "Twi"],
    gender: "male",
    accent: getAccent("Pediatrics"),
    verified: true,
    consultFee: "$130",
  },
];

/* ═══════════════════════ CUSTOM HOOKS ═════════════════════════ */

/** Debounces a value by `delay` ms — prevents excessive re-renders on keystroke */
function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

/* ═══════════════════════ ANIMATION VARIANTS ═══════════════════ */
const heroVariants: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 20, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.07, ease: EASE_OUT },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
};

const drawerVariants: Variants = {
  hidden:  { x: "-100%", opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.35, ease: EASE_OUT } },
  exit:    { x: "-100%", opacity: 0, transition: { duration: 0.25 } },
};

/* ═══════════════════════ ROOT COMPONENT ═══════════════════════ */
export default function FindDoctorClient() {
  const [filters, dispatch] = useReducer(filterReducer, INITIAL_FILTERS);
  const [sort,    setSort]  = useState<SortKey>("best_match");
  const [view,    setView]  = useState<ViewMode>("grid");
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const reduced    = useReducedMotion();
  const searchId   = useId();
  const debouncedQ = useDebounce(filters.query, 300);

  /* Simulate async search delay for skeleton loading */
  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(id);
  }, [debouncedQ, filters.specialty, filters.location, filters.gender,
      filters.language, filters.experience, filters.availableOnly]);

  /* Count active filters (excluding defaults) */
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.specialty    !== "All Specialties") count++;
    if (filters.location     !== "All Locations")   count++;
    if (filters.gender       !== "any")             count++;
    if (filters.language     !== "Any Language")    count++;
    if (filters.experience   >   0)                 count++;
    if (filters.availableOnly)                      count++;
    return count;
  }, [filters]);

  /* Filter + sort pipeline — memoized for performance */
  const results = useMemo(() => {
    let list = [...DOCTORS];

    const q = debouncedQ.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.department.toLowerCase().includes(q) ||
          d.bio.toLowerCase().includes(q)
      );
    }
    if (filters.specialty !== "All Specialties") {
      list = list.filter((d) => d.specialty === filters.specialty);
    }
    if (filters.location !== "All Locations") {
      list = list.filter((d) => d.location === filters.location);
    }
    if (filters.gender !== "any") {
      list = list.filter((d) => d.gender === filters.gender);
    }
    if (filters.language !== "Any Language") {
      list = list.filter((d) => d.languages.includes(filters.language));
    }
    if (filters.experience > 0) {
      list = list.filter((d) => d.experience >= filters.experience);
    }
    if (filters.availableOnly) {
      list = list.filter((d) => d.availableToday);
    }

    // Sort
    switch (sort) {
      case "rating":     list.sort((a, b) => b.rating     - a.rating);     break;
      case "reviews":    list.sort((a, b) => b.reviews    - a.reviews);    break;
      case "experience": list.sort((a, b) => b.experience - a.experience); break;
      case "name":       list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }

    return list;
  }, [debouncedQ, filters, sort]);

  return (
    <div className="min-h-screen" style={{ background: C.surface }}>

      {/* ── Hero search panel ─────────────────────────────── */}
      <HeroBanner
        filters={filters}
        dispatch={dispatch}
        searchId={searchId}
        reduced={!!reduced}
      />

      {/* ── Main layout: sidebar + results ────────────────── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-10">
        <div className="flex gap-7">

          {/* Sidebar — desktop only */}
          <aside
            className="hidden lg:flex flex-col gap-0 w-[260px] xl:w-[280px] flex-shrink-0"
            aria-label="Doctor search filters"
          >
            <FilterSidebar
              filters={filters}
              dispatch={dispatch}
              activeFilterCount={activeFilterCount}
            />
          </aside>

          {/* Results column */}
          <div className="flex-1 min-w-0">
            <ResultsToolbar
              count={results.length}
              sort={sort}
              onSort={setSort}
              view={view}
              onView={setView}
              activeFilterCount={activeFilterCount}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
              filters={filters}
              dispatch={dispatch}
            />

            {/* Card grid */}
            <AnimatePresence mode="wait">
              {loading ? (
                <SkeletonGrid key="skeleton" view={view} />
              ) : results.length === 0 ? (
                <EmptyState
                  key="empty"
                  hasActiveFilters={!!debouncedQ || activeFilterCount > 0}
                  onReset={() => dispatch({ type: "RESET" })}
                />
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={
                    view === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                      : "flex flex-col gap-4"
                  }
                >
                  {results.map((doc, i) =>
                    view === "grid" ? (
                      <DoctorGridCard
                        key={doc.id}
                        doctor={doc}
                        index={i}
                        reduced={!!reduced}
                      />
                    ) : (
                      <DoctorListCard
                        key={doc.id}
                        doctor={doc}
                        index={i}
                        reduced={!!reduced}
                      />
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Mobile filter drawer ───────────────────────────── */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: "rgba(2,29,61,0.32)", backdropFilter: "blur(4px)" }}
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden
            />
            {/* Drawer */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 left-0 z-50 w-[300px] lg:hidden overflow-y-auto"
              style={{ background: C.white, boxShadow: "4px 0 32px rgba(2,29,61,0.14)" }}
              aria-label="Filter drawer"
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between px-5 py-4 sticky top-0"
                style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}
              >
                <span className="text-[15px] font-bold" style={{ color: C.navy }}>
                  Filters
                  {activeFilterCount > 0 && (
                    <span
                      className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                      style={{ background: C.blue }}
                    >
                      {activeFilterCount}
                    </span>
                  )}
                </span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 rounded-xl transition-colors"
                  style={{ color: C.hint }}
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-5">
                <FilterSidebar
                  filters={filters}
                  dispatch={dispatch}
                  activeFilterCount={activeFilterCount}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════ HERO BANNER ══════════════════════════ */
interface HeroBannerProps {
  filters:   FilterState;
  dispatch:  React.Dispatch<FilterAction>;
  searchId:  string;
  reduced:   boolean;
}

function HeroBanner({ filters, dispatch, searchId, reduced }: HeroBannerProps) {
  return (
    <section
      className="relative overflow-hidden pt-28 pb-20"
      style={{
        background: `linear-gradient(145deg, ${C.navy} 0%, #04306a 55%, #053d84 100%)`,
      }}
      aria-labelledby="find-doctor-heading"
    >
      {/* Background decorations */}
      <div aria-hidden className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${C.blue}28 0%, transparent 65%)`, filter: "blur(64px)" }} />
      <div aria-hidden className="absolute -bottom-20 left-[20%] w-80 h-80 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${C.teal}18 0%, transparent 65%)`, filter: "blur(56px)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Headline */}
        <motion.div
          variants={heroVariants}
          initial={reduced ? undefined : "hidden"}
          animate="visible"
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <div className="h-px w-8 rounded-full bg-blue-300/40" />
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-blue-200/70">
              Our Medical Team
            </span>
            <div className="h-px w-8 rounded-full bg-blue-300/40" />
          </div>
          <h1
            id="find-doctor-heading"
            className="font-display tracking-[-0.02em] leading-[1.07] text-white mb-4"
            style={{ fontSize: "clamp(32px, 5vw, 64px)" }}
          >
            Find Your{" "}
            <span className="font-display italic" style={{ color: C.teal, fontWeight: 400 }}>
              Perfect Doctor
            </span>
          </h1>
          <p className="text-[16px] leading-[1.72] max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.60)" }}>
            Browse 120+ board-certified specialists. Search by name, specialty,
            location, or language — then book instantly.
          </p>
        </motion.div>

        {/* Search panel */}
        <motion.div
          variants={heroVariants}
          initial={reduced ? undefined : "hidden"}
          animate="visible"
          transition={{ delay: 0.15 }}
          className="max-w-3xl mx-auto"
        >
          <SearchPanel filters={filters} dispatch={dispatch} searchId={searchId} />
        </motion.div>

        {/* Quick stats */}
        <motion.div
          variants={heroVariants}
          initial={reduced ? undefined : "hidden"}
          animate="visible"
          transition={{ delay: 0.28 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mt-10"
        >
          {[
            { value: "120+",  label: "Specialists"     },
            { value: "15K+",  label: "Patients Served" },
            { value: "4.9★",  label: "Avg. Rating"     },
            { value: "24/7",  label: "Available"       },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-[22px] font-bold text-white leading-none mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {value}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "rgba(255,255,255,0.40)" }}>
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Search Panel (hero) ───────────────────────────────────────── */
function SearchPanel({
  filters,
  dispatch,
  searchId,
}: {
  filters: FilterState;
  dispatch: React.Dispatch<FilterAction>;
  searchId: string;
}) {
  return (
    <div
      className="rounded-2xl p-2 shadow-[0_24px_64px_rgba(0,87,184,0.28)]"
      style={{ background: "rgba(255,255,255,0.96)", backdropFilter: "blur(20px)" }}
      role="search"
      aria-label="Search for doctors"
    >
      <div className="flex flex-col sm:flex-row gap-2">
        {/* Search input */}
        <label htmlFor={searchId} className="sr-only">Search by name or specialty</label>
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: C.hint }} aria-hidden />
          <input
            id={searchId}
            type="text"
            placeholder="Doctor name or specialty…"
            value={filters.query}
            onChange={(e) => dispatch({ type: "SET_QUERY", payload: e.target.value })}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium outline-none transition-all duration-200"
            style={{
              background: C.surface,
              color: C.navy,
              border: `1px solid ${C.border}`,
            }}
            onFocus={e => (e.currentTarget.style.borderColor = C.blue)}
            onBlur={e => (e.currentTarget.style.borderColor = C.border)}
            aria-label="Search doctors"
            autoComplete="off"
          />
          {filters.query && (
            <button
              onClick={() => dispatch({ type: "SET_QUERY", payload: "" })}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-colors"
              style={{ color: C.hint }}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Specialty select */}
        <div className="relative sm:w-44">
          <label htmlFor="hero-specialty" className="sr-only">Specialty</label>
          <select
            id="hero-specialty"
            value={filters.specialty}
            onChange={(e) => dispatch({ type: "SET_SPECIALTY", payload: e.target.value })}
            className="w-full appearance-none pl-4 pr-8 py-3.5 rounded-xl text-[14px] font-medium outline-none transition-all duration-200 cursor-pointer"
            style={{
              background: C.surface,
              color: filters.specialty !== "All Specialties" ? C.blue : C.muted,
              border: `1px solid ${filters.specialty !== "All Specialties" ? C.blue + "44" : C.border}`,
              fontWeight: filters.specialty !== "All Specialties" ? 700 : undefined,
            }}
            aria-label="Filter by specialty"
          >
            {SPECIALTIES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: C.hint }} aria-hidden />
        </div>

        {/* Search CTA */}
        <button
          className="flex items-center justify-center gap-2 text-[14px] font-bold text-white px-6 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`,
            boxShadow:  `0 4px 14px rgba(0,87,184,0.38)`,
          }}
          type="submit"
          aria-label="Search doctors"
        >
          <Search size={15} aria-hidden />
          Find Doctors
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════ FILTER SIDEBAR ════════════════════════ */
interface FilterSidebarProps {
  filters:           FilterState;
  dispatch:          React.Dispatch<FilterAction>;
  activeFilterCount: number;
}

function FilterSidebar({ filters, dispatch, activeFilterCount }: FilterSidebarProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Reset */}
      {activeFilterCount > 0 && (
        <button
          onClick={() => dispatch({ type: "RESET" })}
          className="flex items-center gap-1.5 text-[12px] font-bold transition-colors duration-200"
          style={{ color: C.blue }}
        >
          <RefreshCw size={12} />
          Clear all filters ({activeFilterCount})
        </button>
      )}

      {/* Available today toggle */}
      <FilterGroup title="Availability">
        <button
          onClick={() => dispatch({ type: "TOGGLE_AVAILABLE" })}
          className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-[13px] font-semibold transition-all duration-200"
          style={{
            background:  filters.availableOnly ? `${C.blue}0E`  : C.surface,
            border:      `1px solid ${filters.availableOnly ? C.blue + "30" : C.border}`,
            color:       filters.availableOnly ? C.blue : C.muted,
          }}
          aria-pressed={filters.availableOnly}
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={14} style={{ color: filters.availableOnly ? "#059669" : C.hint }} />
            Available Today
          </span>
          <div
            className="w-9 h-5 rounded-full transition-colors duration-200 relative"
            style={{ background: filters.availableOnly ? C.blue : "rgba(2,29,61,0.15)" }}
          >
            <div
              className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200"
              style={{ transform: `translateX(${filters.availableOnly ? "18px" : "2px"})` }}
            />
          </div>
        </button>
      </FilterGroup>

      {/* Specialty */}
      <FilterGroup title="Specialty">
        <div className="flex flex-col gap-1">
          {SPECIALTIES.map((s) => (
            <FilterRadio
              key={s}
              label={s}
              checked={filters.specialty === s}
              onChange={() => dispatch({ type: "SET_SPECIALTY", payload: s })}
              accent={s !== "All Specialties" ? getAccent(s) : C.hint}
            />
          ))}
        </div>
      </FilterGroup>

      {/* Location */}
      <FilterGroup title="Location">
        <div className="relative">
          <label htmlFor="sidebar-location" className="sr-only">Location</label>
          <select
            id="sidebar-location"
            value={filters.location}
            onChange={(e) => dispatch({ type: "SET_LOCATION", payload: e.target.value })}
            className="w-full appearance-none px-4 py-3 rounded-xl text-[13px] font-semibold outline-none cursor-pointer"
            style={{
              background: C.surface,
              border: `1px solid ${C.border}`,
              color: filters.location !== "All Locations" ? C.blue : C.muted,
            }}
          >
            {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: C.hint }} />
        </div>
      </FilterGroup>

      {/* Gender */}
      <FilterGroup title="Gender">
        <div className="flex gap-2">
          {(["any", "male", "female"] as Gender[]).map((g) => (
            <button
              key={g}
              onClick={() => dispatch({ type: "SET_GENDER", payload: g })}
              className="flex-1 py-2.5 rounded-xl text-[12px] font-bold capitalize transition-all duration-200"
              style={{
                background: filters.gender === g ? C.blue : C.surface,
                color:      filters.gender === g ? "#fff" : C.muted,
                border:     `1px solid ${filters.gender === g ? C.blue : C.border}`,
              }}
              aria-pressed={filters.gender === g}
            >
              {g === "any" ? "Any" : g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Language */}
      <FilterGroup title="Language">
        <div className="relative">
          <label htmlFor="sidebar-language" className="sr-only">Language</label>
          <select
            id="sidebar-language"
            value={filters.language}
            onChange={(e) => dispatch({ type: "SET_LANGUAGE", payload: e.target.value })}
            className="w-full appearance-none px-4 py-3 rounded-xl text-[13px] font-semibold outline-none cursor-pointer"
            style={{
              background: C.surface,
              border: `1px solid ${C.border}`,
              color: filters.language !== "Any Language" ? C.blue : C.muted,
            }}
          >
            {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: C.hint }} />
        </div>
      </FilterGroup>

      {/* Experience */}
      <FilterGroup title="Experience">
        <div className="flex flex-col gap-1">
          {EXPERIENCE_OPTIONS.map(({ label, value }) => (
            <FilterRadio
              key={value}
              label={label}
              checked={filters.experience === value}
              onChange={() => dispatch({ type: "SET_EXPERIENCE", payload: value })}
              accent={C.blue}
            />
          ))}
        </div>
      </FilterGroup>
    </div>
  );
}

/* ── Filter group wrapper ──────────────────────────────────────── */
function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p
        className="text-[10px] font-bold uppercase tracking-[0.1em] mb-3"
        style={{ color: C.hint }}
      >
        {title}
      </p>
      {children}
    </div>
  );
}

/* ── Filter radio row ──────────────────────────────────────────── */
function FilterRadio({
  label, checked, onChange, accent,
}: {
  label: string; checked: boolean; onChange: () => void; accent: string;
}) {
  return (
    <button
      onClick={onChange}
      className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-[13px] font-medium text-left transition-all duration-150"
      style={{
        background: checked ? `${accent}0D` : "transparent",
        color: checked ? accent : C.muted,
        fontWeight: checked ? 700 : undefined,
      }}
      aria-pressed={checked}
    >
      <span
        className="w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors duration-150"
        style={{ borderColor: checked ? accent : C.hint }}
      >
        {checked && (
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: accent }}
          />
        )}
      </span>
      {label}
    </button>
  );
}

/* ═══════════════════════ RESULTS TOOLBAR ═══════════════════════ */
interface ResultsToolbarProps {
  count:              number;
  sort:               SortKey;
  onSort:             (s: SortKey) => void;
  view:               ViewMode;
  onView:             (v: ViewMode) => void;
  activeFilterCount:  number;
  onOpenMobileFilters:() => void;
  filters:            FilterState;
  dispatch:           React.Dispatch<FilterAction>;
}

function ResultsToolbar({
  count, sort, onSort, view, onView,
  activeFilterCount, onOpenMobileFilters,
  filters, dispatch,
}: ResultsToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      {/* Left — count + mobile filter button */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={onOpenMobileFilters}
          className="lg:hidden flex items-center gap-2 text-[13px] font-bold px-4 py-2.5 rounded-xl transition-all duration-200"
          style={{
            background: activeFilterCount > 0 ? `${C.blue}0E` : C.white,
            border:     `1px solid ${activeFilterCount > 0 ? C.blue + "30" : C.border}`,
            color:      activeFilterCount > 0 ? C.blue : C.muted,
          }}
          aria-label="Open filters"
        >
          <SlidersHorizontal size={14} />
          Filters
          {activeFilterCount > 0 && (
            <span
              className="w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center"
              style={{ background: C.blue }}
            >
              {activeFilterCount}
            </span>
          )}
        </button>

        <p className="text-[13px]" style={{ color: C.hint }}>
          <span className="font-bold" style={{ color: C.navy }}>{count}</span>
          {" "}doctor{count !== 1 ? "s" : ""} found
        </p>

        {/* Available today pill */}
        <button
          onClick={() => dispatch({ type: "TOGGLE_AVAILABLE" })}
          className="flex items-center gap-1.5 text-[12px] font-bold px-3 py-1.5 rounded-full transition-all duration-200"
          style={{
            background: filters.availableOnly ? "#059669" : C.white,
            border:     `1px solid ${filters.availableOnly ? "#059669" : C.border}`,
            color:      filters.availableOnly ? "#fff" : C.muted,
          }}
          aria-pressed={filters.availableOnly}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: filters.availableOnly ? "#fff" : "#059669" }}
          />
          Available Today
        </button>
      </div>

      {/* Right — sort + view toggle */}
      <div className="flex items-center gap-2">
        {/* Sort */}
        <div className="relative">
          <label htmlFor="sort-select" className="sr-only">Sort results</label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => onSort(e.target.value as SortKey)}
            className="appearance-none pl-3 pr-8 py-2.5 rounded-xl text-[13px] font-semibold outline-none cursor-pointer"
            style={{
              background: C.white,
              border: `1px solid ${C.border}`,
              color: C.muted,
            }}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: C.hint }} />
        </div>

        {/* View toggle */}
        <div
          className="flex rounded-xl overflow-hidden"
          style={{ border: `1px solid ${C.border}`, background: C.white }}
          role="group"
          aria-label="Results layout"
        >
          {(["grid", "list"] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => onView(v)}
              className="p-2.5 transition-colors duration-150"
              style={{
                background: view === v ? C.blue : "transparent",
                color:      view === v ? "#fff" : C.hint,
              }}
              aria-label={`${v} view`}
              aria-pressed={view === v}
            >
              {v === "grid" ? <LayoutGrid size={15} /> : <List size={15} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ DOCTOR GRID CARD ═════════════════════ */
function DoctorGridCard({
  doctor, index, reduced,
}: {
  doctor: Doctor; index: number; reduced: boolean;
}) {
  const a = doctor.accent;

  return (
    <motion.article
      variants={cardVariants}
      custom={reduced ? 0 : index}
      initial={reduced ? undefined : "hidden"}
      animate="visible"
      exit="exit"
      className="group relative rounded-3xl overflow-hidden flex flex-col"
      style={{
        background:  C.white,
        border:      `1px solid ${C.border}`,
        boxShadow:   "0 2px 12px rgba(2,29,61,0.06)",
      }}
      whileHover={reduced ? undefined : {
        y: -5,
        boxShadow: `0 18px 44px rgba(2,29,61,0.11)`,
        borderColor: `${a}30`,
        transition: { duration: 0.26, ease: EASE_OUT },
      }}
      aria-label={`${doctor.name}, ${doctor.specialty}`}
    >
      {/* Top accent bar */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[2.5px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
        style={{ background: `linear-gradient(90deg, ${a}, transparent 80%)` }}
      />

      {/* Photo */}
      <div className="relative w-full h-52 overflow-hidden flex-shrink-0">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(2,29,61,0.35) 0%, transparent 50%)" }}
        />
        {/* Specialty badge */}
        <span
          className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-lg"
          style={{ background: `${a}EE`, color: "#fff" }}
        >
          {doctor.specialty}
        </span>
        {/* Verified badge */}
        {doctor.verified && (
          <span
            className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg"
            style={{ background: "rgba(255,255,255,0.92)", color: "#059669" }}
            title="Verified specialist"
          >
            <CheckCircle2 size={11} />
            Verified
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Name row */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[16px] font-bold leading-snug" style={{ color: C.navy }}>
              {doctor.name}
            </h3>
            <p className="text-[12px] font-semibold mt-0.5" style={{ color: C.hint }}>
              {doctor.title} · {doctor.department}
            </p>
          </div>
          {/* Rating pill */}
          <div
            className="flex items-center gap-1 flex-shrink-0 px-2.5 py-1.5 rounded-xl"
            style={{ background: `${a}0D`, border: `1px solid ${a}22` }}
          >
            <Star size={11} fill={a} style={{ color: a }} aria-hidden />
            <span className="text-[12px] font-bold" style={{ color: a }}>
              {doctor.rating}
            </span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-[13px] leading-[1.65] flex-1 line-clamp-2" style={{ color: C.muted }}>
          {doctor.bio}
        </p>

        {/* Meta row */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[12px]" style={{ color: C.hint }}>
            <MapPin size={12} style={{ color: a, flexShrink: 0 }} aria-hidden />
            {doctor.location}
            <span className="mx-1 opacity-40">·</span>
            <Briefcase size={11} style={{ flexShrink: 0 }} aria-hidden />
            {doctor.experience}yr exp.
          </div>
          <div className="flex items-center gap-2 text-[12px]">
            <Clock size={12} style={{ color: doctor.availableToday ? "#059669" : C.hint, flexShrink: 0 }} aria-hidden />
            <span
              className="font-semibold"
              style={{ color: doctor.availableToday ? "#059669" : C.hint }}
            >
              {doctor.nextAvailable}
            </span>
          </div>
          {/* Languages */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Languages size={11} style={{ color: C.hint, flexShrink: 0 }} aria-label="Languages:" />
            {doctor.languages.map((l) => (
              <span
                key={l}
                className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
                style={{ background: C.surface, color: C.muted }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center gap-2 pt-4"
          style={{ borderTop: `1px solid ${C.border}` }}
        >
          <Link
            href={`/doctors/${doctor.id}`}
            className="flex-1 text-center text-[12px] font-bold py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: `${a}0D`,
              border:     `1px solid ${a}28`,
              color:       a,
            }}
            aria-label={`View profile of ${doctor.name}`}
          >
            View Profile
          </Link>
          <Link
            href={`/book-appointment?doctor=${doctor.id}`}
            className="flex-1 text-center text-[12px] font-bold text-white py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            style={{
              background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})`,
              boxShadow:  `0 3px 10px rgba(0,87,184,0.28)`,
            }}
            aria-label={`Book appointment with ${doctor.name}`}
          >
            Book Now
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ═══════════════════════ DOCTOR LIST CARD ═════════════════════ */
function DoctorListCard({
  doctor, index, reduced,
}: {
  doctor: Doctor; index: number; reduced: boolean;
}) {
  const a = doctor.accent;

  return (
    <motion.article
      variants={cardVariants}
      custom={reduced ? 0 : index}
      initial={reduced ? undefined : "hidden"}
      animate="visible"
      exit="exit"
      className="group relative rounded-2xl overflow-hidden"
      style={{
        background:  C.white,
        border:      `1px solid ${C.border}`,
        boxShadow:   "0 2px 10px rgba(2,29,61,0.05)",
      }}
      whileHover={reduced ? undefined : {
        y: -3,
        boxShadow: `0 12px 32px rgba(2,29,61,0.10)`,
        borderColor: `${a}30`,
        transition: { duration: 0.22 },
      }}
      aria-label={`${doctor.name}, ${doctor.specialty}`}
    >
      {/* Left accent */}
      <div
        aria-hidden
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: a, opacity: 0.7 }}
      />

      <div className="flex items-center gap-5 p-5 pl-6">
        {/* Photo */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden flex-shrink-0">
          <Image
            src={doctor.image}
            alt={doctor.name}
            fill
            className="object-cover object-top"
            loading="lazy"
            sizes="80px"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start gap-x-4 gap-y-1 mb-1.5">
            <h3 className="text-[15px] font-bold" style={{ color: C.navy }}>
              {doctor.name}
            </h3>
            <span
              className="text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-0.5 rounded-md"
              style={{ background: `${a}15`, color: a }}
            >
              {doctor.specialty}
            </span>
            {doctor.verified && (
              <span className="flex items-center gap-0.5 text-[10px] font-bold" style={{ color: "#059669" }}>
                <CheckCircle2 size={10} /> Verified
              </span>
            )}
          </div>
          <p className="text-[12px] mb-2 hidden sm:block line-clamp-1" style={{ color: C.hint }}>
            {doctor.title} · {doctor.department} · {doctor.experience}yr exp.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
            <span className="flex items-center gap-1" style={{ color: C.hint }}>
              <Star size={11} fill={a} style={{ color: a }} /> {doctor.rating} ({doctor.reviews})
            </span>
            <span className="flex items-center gap-1" style={{ color: C.hint }}>
              <MapPin size={11} style={{ color: a }} /> {doctor.location}
            </span>
            <span
              className="flex items-center gap-1 font-semibold"
              style={{ color: doctor.availableToday ? "#059669" : C.hint }}
            >
              <Clock size={11} /> {doctor.nextAvailable}
            </span>
          </div>
        </div>

        {/* CTA column */}
        <div className="flex-shrink-0 hidden sm:flex flex-col items-end gap-2.5">
          <p className="text-[11px] font-bold" style={{ color: C.hint }}>
            From {doctor.consultFee}
          </p>
          <Link
            href={`/book-appointment?doctor=${doctor.id}`}
            className="flex items-center gap-1.5 text-[12px] font-bold text-white px-4 py-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})`,
              boxShadow:  `0 3px 10px rgba(0,87,184,0.28)`,
            }}
            aria-label={`Book with ${doctor.name}`}
          >
            <Calendar size={12} />
            Book Now
          </Link>
          <Link
            href={`/doctors/${doctor.id}`}
            className="text-[11px] font-bold transition-colors duration-200"
            style={{ color: C.blue }}
            aria-label={`View ${doctor.name}'s profile`}
          >
            View Profile <ArrowRight size={10} className="inline" />
          </Link>
        </div>
      </div>

      {/* Mobile CTA row */}
      <div className="sm:hidden flex gap-2 px-5 pb-4 pt-0">
        <Link
          href={`/doctors/${doctor.id}`}
          className="flex-1 text-center text-[12px] font-bold py-2.5 rounded-xl"
          style={{ background: `${a}0D`, border: `1px solid ${a}28`, color: a }}
          aria-label={`View ${doctor.name}'s profile`}
        >
          Profile
        </Link>
        <Link
          href={`/book-appointment?doctor=${doctor.id}`}
          className="flex-1 text-center text-[12px] font-bold text-white py-2.5 rounded-xl"
          style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}
          aria-label={`Book with ${doctor.name}`}
        >
          Book Now
        </Link>
      </div>
    </motion.article>
  );
}

/* ═══════════════════════ SKELETON LOADING ═════════════════════ */
/** Shimmer pulse — CSS animation for skeleton placeholder */
function SkeletonPulse({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <motion.div
      className={className}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      style={{ background: "rgba(2,29,61,0.07)", borderRadius: 8, ...style }}
      aria-hidden
    />
  );
}

function SkeletonCard() {
  return (
    <div
      className="rounded-3xl overflow-hidden"
      style={{ background: C.white, border: `1px solid ${C.border}` }}
      aria-hidden
    >
      <SkeletonPulse style={{ height: "208px", borderRadius: 0 }} />
      <div className="p-6 flex flex-col gap-3">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2">
            <SkeletonPulse style={{ height: 18, width: 160 }} />
            <SkeletonPulse style={{ height: 13, width: 120 }} />
          </div>
          <SkeletonPulse style={{ height: 32, width: 52, borderRadius: 12 }} />
        </div>
        <SkeletonPulse style={{ height: 13, width: "100%" }} />
        <SkeletonPulse style={{ height: 13, width: "80%" }} />
        <div className="flex flex-col gap-2 mt-1">
          <SkeletonPulse style={{ height: 13, width: 140 }} />
          <SkeletonPulse style={{ height: 13, width: 110 }} />
        </div>
        <div className="flex gap-2 mt-2">
          <SkeletonPulse style={{ height: 40, flex: 1, borderRadius: 12 }} />
          <SkeletonPulse style={{ height: 40, flex: 1, borderRadius: 12 }} />
        </div>
      </div>
    </div>
  );
}

function SkeletonGrid({ view }: { view: ViewMode }) {
  return (
    <div
      className={
        view === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
          : "flex flex-col gap-4"
      }
      role="status"
      aria-label="Loading doctors…"
      aria-busy="true"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

/* ═══════════════════════ EMPTY STATE ══════════════════════════ */
function EmptyState({
  hasActiveFilters,
  onReset,
}: {
  hasActiveFilters: boolean;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-20 text-center"
      role="status"
      aria-live="polite"
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: `${C.blue}0D`, border: `1px solid ${C.blue}22` }}
        aria-hidden
      >
        <AlertCircle size={28} style={{ color: C.blue }} />
      </div>
      <h3 className="text-[18px] font-bold mb-2" style={{ color: C.navy }}>
        No doctors found
      </h3>
      <p className="text-[14px] mb-6 max-w-xs leading-relaxed" style={{ color: C.muted }}>
        {hasActiveFilters
          ? "No doctors match your current filters. Try adjusting your search criteria."
          : "No doctors are available right now. Please try again later."}
      </p>
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-[13px] font-bold px-5 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})`,
            color: "#fff",
            boxShadow: `0 4px 14px rgba(0,87,184,0.32)`,
          }}
        >
          <RefreshCw size={14} />
          Clear All Filters
        </button>
      )}
    </motion.div>
  );
}