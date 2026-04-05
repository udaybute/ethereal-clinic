"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";

const faqs = [
  {
    q: "Do you accept PPO insurance plans?",
    a: "Yes, we are in-network with most major PPO providers. Our concierge team handles all claim submissions and pre-authorizations to ensure a seamless billing experience for our patients.",
  },
  {
    q: "What should I expect during my first visit?",
    a: "Your initial consultation includes a comprehensive health history review, baseline diagnostic testing, and a personalized wellness roadmap discussion with your lead physician. Plan for approximately 90 minutes.",
  },
  {
    q: "How quickly can I see a specialist?",
    a: "We prioritize member access, typically offering specialist appointments within 48–72 hours. Urgent matters are seen on a same-day basis through our rapid-access program.",
  },
  {
    q: "Do you offer telehealth consultations?",
    a: "Absolutely. Our digital concierge platform allows secure video consultations for follow-ups, prescription renewals, and non-emergency care — available 24/7 for enrolled patients.",
  },
  {
    q: "What makes The Ethereal Clinic different?",
    a: "We blend the clinical precision of a top-tier medical center with the ambiance of a luxury wellness retreat. Every touchpoint — from scheduling to discharge — is designed with your comfort and dignity in mind.",
  },
  {
    q: "Are there membership or concierge packages?",
    a: "Yes, we offer annual concierge memberships that include priority scheduling, dedicated care coordinators, comprehensive annual health assessments, and exclusive wellness programs.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#f3f4f5]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span className="chip-peace mb-4 inline-flex">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#00478d] mb-4 font-manrope">
            Common Inquiries
          </h2>
          <p className="text-[#424752] text-lg">
            Your journey to wellness should be transparent and effortless.
          </p>
        </FadeIn>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition-colors gap-4"
                  aria-expanded={open === i}
                >
                  <span className="font-bold text-[#00478d] font-manrope text-base leading-snug">
                    {faq.q}
                  </span>
                  <div className="shrink-0 w-7 h-7 rounded-full bg-[#d6e3ff]/60 flex items-center justify-center">
                    {open === i ? (
                      <Minus size={14} className="text-[#00478d]" />
                    ) : (
                      <Plus size={14} className="text-[#00478d]" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[#424752] text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
