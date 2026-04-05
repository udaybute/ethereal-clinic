"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ChevronLeft, Calendar, Clock, User, FileText, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionWrapper";

const steps = ["Service", "Doctor", "Date & Time", "Details", "Confirm"];

const services = [
  "Primary Care",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Integrative Medicine",
  "Pediatrics",
  "Urgent Care",
  "Other / General",
];

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
];

const doctors = {
  "Primary Care": ["Dr. Priya Nair", "Dr. Lucas White"],
  Cardiology: ["Dr. Amelia Carter", "Dr. Raj Patel"],
  Neurology: ["Dr. James Okafor", "Dr. Elena Vasquez"],
  Orthopedics: ["Dr. Marcus Webb", "Dr. Sarah Kim"],
  "Integrative Medicine": ["Dr. Sophia Chen", "Dr. David Hart"],
  Pediatrics: ["Dr. Kwame Asante", "Dr. Maria Santos"],
  "Urgent Care": ["On-call Physician"],
  "Other / General": ["Any Available Specialist"],
};

const stepIcons = [Sparkles, User, Calendar, FileText, Check];

export default function BookingClient() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    service: "",
    doctor: "",
    date: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    insurance: "",
    reason: "",
    isNewPatient: true,
  });
  const [submitted, setSubmitted] = useState(false);

  function setField(field: string, value: string | boolean) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function canAdvance() {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.doctor;
    if (step === 2) return !!form.date && !!form.time;
    if (step === 3) return !!form.firstName && !!form.lastName && !!form.email && !!form.phone;
    return true;
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-[2.5rem] p-12 text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-[#9df4ce] flex items-center justify-center mx-auto mb-6">
            <Check size={36} className="text-[#00523b]" strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-extrabold text-[#00478d] mb-3 font-manrope">
            Appointment Confirmed!
          </h2>
          <p className="text-[#424752] leading-relaxed mb-2">
            <strong>{form.doctor}</strong> — <strong>{form.service}</strong>
          </p>
          <p className="text-[#424752] mb-6">
            {form.date} at {form.time}
          </p>
          <p className="text-sm text-[#727783] mb-8">
            A confirmation has been sent to{" "}
            <span className="text-[#00478d] font-semibold">{form.email}</span>
          </p>
          <button
            onClick={() => { setSubmitted(false); setStep(0); setForm((f) => ({ ...f, service: "", doctor: "", date: "", time: "" })); }}
            className="text-sm text-[#00478d] font-bold hover:underline"
          >
            Book Another Appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-12 bg-gradient-to-br from-[#00478d] to-[#005eb8]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="chip-peace mb-4 inline-flex">Schedule Visit</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 font-manrope">
              Book Your Appointment
            </h1>
            <p className="text-[#d6e3ff] text-lg">
              Complete your booking in just a few simple steps.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stepper + Form */}
      <section className="py-16 px-6 lg:px-8 bg-[#f8f9fa] min-h-screen">
        <div className="max-w-3xl mx-auto">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-12">
            {steps.map((label, i) => {
              const StepIcon = stepIcons[i];
              const done = i < step;
              const active = i === step;
              return (
                <div key={label} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-2">
                    <motion.div
                      animate={{
                        backgroundColor: done
                          ? "#00478d"
                          : active
                          ? "#005eb8"
                          : "#e7e8e9",
                        scale: active ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm"
                    >
                      {done ? (
                        <Check size={16} className="text-white" strokeWidth={3} />
                      ) : (
                        <StepIcon
                          size={16}
                          className={active ? "text-white" : "text-[#727783]"}
                        />
                      )}
                    </motion.div>
                    <span
                      className={`text-[10px] font-bold hidden sm:block ${
                        active ? "text-[#00478d]" : done ? "text-[#00478d]" : "text-[#727783]"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-px mx-2 mt-[-1rem]">
                      <motion.div
                        animate={{ scaleX: done ? 1 : 0 }}
                        transition={{ duration: 0.4 }}
                        className="h-full bg-[#00478d] origin-left"
                        style={{ height: "2px", backgroundColor: done ? "#00478d" : "#e7e8e9" }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="glass rounded-[2rem] p-8 lg:p-10"
            >
              {/* Step 0: Service */}
              {step === 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#00478d] mb-2 font-manrope">
                    What do you need?
                  </h2>
                  <p className="text-[#424752] text-sm mb-7">
                    Select the type of care or specialty you are seeking.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {services.map((s) => (
                      <button
                        key={s}
                        onClick={() => setField("service", s)}
                        className={`p-4 rounded-2xl text-sm font-semibold text-left transition-all duration-200 border-2 ${
                          form.service === s
                            ? "border-[#00478d] bg-[#d6e3ff]/50 text-[#00478d]"
                            : "border-[#e7e8e9] bg-white text-[#424752] hover:border-[#d6e3ff] hover:bg-[#d6e3ff]/20"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Doctor */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#00478d] mb-2 font-manrope">
                    Choose your doctor
                  </h2>
                  <p className="text-[#424752] text-sm mb-7">
                    Available specialists for{" "}
                    <strong>{form.service}</strong>.
                  </p>
                  <div className="flex flex-col gap-3">
                    {(doctors[form.service as keyof typeof doctors] || []).map(
                      (d) => (
                        <button
                          key={d}
                          onClick={() => setField("doctor", d)}
                          className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                            form.doctor === d
                              ? "border-[#00478d] bg-[#d6e3ff]/40"
                              : "border-[#e7e8e9] bg-white hover:border-[#d6e3ff]"
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-[#d6e3ff]/60 flex items-center justify-center shrink-0">
                            <User size={18} className="text-[#00478d]" />
                          </div>
                          <div>
                            <p className="font-bold text-[#191c1d] text-sm">{d}</p>
                            <p className="text-xs text-[#424752]">{form.service}</p>
                          </div>
                          {form.doctor === d && (
                            <Check
                              size={16}
                              className="text-[#00478d] ml-auto"
                              strokeWidth={3}
                            />
                          )}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Date & Time */}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#00478d] mb-2 font-manrope">
                    Pick a date & time
                  </h2>
                  <p className="text-[#424752] text-sm mb-7">
                    Select your preferred appointment slot.
                  </p>
                  <div className="mb-6">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424752] mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setField("date", e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#e7e8e9] text-[#191c1d] text-sm outline-none focus:border-[#00478d] focus:ring-2 focus:ring-[#00478d]/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424752] mb-3">
                      Available Times
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {timeSlots.map((t) => (
                        <button
                          key={t}
                          onClick={() => setField("time", t)}
                          className={`py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                            form.time === t
                              ? "bg-[#00478d] text-white border-[#00478d] shadow"
                              : "bg-white text-[#424752] border-[#e7e8e9] hover:border-[#00478d]/40 hover:text-[#00478d]"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Patient Details */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#00478d] mb-2 font-manrope">
                    Your information
                  </h2>
                  <p className="text-[#424752] text-sm mb-7">
                    All information is encrypted and HIPAA-compliant.
                  </p>

                  {/* New / Returning */}
                  <div className="flex gap-3 mb-6">
                    {[
                      { label: "New Patient", val: true },
                      { label: "Returning Patient", val: false },
                    ].map(({ label, val }) => (
                      <button
                        key={label}
                        onClick={() => setField("isNewPatient", val)}
                        className={`flex-1 py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                          form.isNewPatient === val
                            ? "border-[#00478d] bg-[#d6e3ff]/40 text-[#00478d]"
                            : "border-[#e7e8e9] text-[#424752] hover:border-[#d6e3ff]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: "firstName", label: "First Name", placeholder: "Jane" },
                      { id: "lastName", label: "Last Name", placeholder: "Smith" },
                      { id: "email", label: "Email", placeholder: "jane@example.com" },
                      { id: "phone", label: "Phone", placeholder: "+1 (555) 000-0000" },
                      { id: "dob", label: "Date of Birth", placeholder: "", type: "date" },
                      { id: "insurance", label: "Insurance Provider", placeholder: "Blue Shield, Aetna…" },
                    ].map(({ id, label, placeholder, type }) => (
                      <div key={id}>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#424752] mb-1.5">
                          {label}
                        </label>
                        <input
                          type={type || "text"}
                          placeholder={placeholder}
                          value={form[id as keyof typeof form] as string}
                          onChange={(e) => setField(id, e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#e7e8e9] text-[#191c1d] text-sm placeholder-[#c2c6d4] outline-none focus:border-[#00478d] focus:ring-2 focus:ring-[#00478d]/20 transition"
                        />
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#424752] mb-1.5">
                        Reason for Visit
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Briefly describe your symptoms or concerns…"
                        value={form.reason}
                        onChange={(e) => setField("reason", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#e7e8e9] text-[#191c1d] text-sm placeholder-[#c2c6d4] outline-none focus:border-[#00478d] focus:ring-2 focus:ring-[#00478d]/20 transition resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirm */}
              {step === 4 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#00478d] mb-2 font-manrope">
                    Review & Confirm
                  </h2>
                  <p className="text-[#424752] text-sm mb-7">
                    Please review your appointment details before confirming.
                  </p>
                  <div className="bg-[#f3f4f5] rounded-2xl p-6 flex flex-col gap-4 mb-8">
                    {[
                      { label: "Service", value: form.service },
                      { label: "Doctor", value: form.doctor },
                      { label: "Date", value: form.date },
                      { label: "Time", value: form.time },
                      { label: "Patient", value: `${form.firstName} ${form.lastName}` },
                      { label: "Email", value: form.email },
                      { label: "Phone", value: form.phone },
                      ...(form.insurance ? [{ label: "Insurance", value: form.insurance }] : []),
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between text-sm">
                        <span className="text-[#727783] font-medium">{label}</span>
                        <span className="text-[#191c1d] font-semibold text-right max-w-xs">{value}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[#727783] mb-6">
                    By confirming, you agree to our{" "}
                    <a href="#" className="text-[#00478d] hover:underline">Terms of Service</a>{" "}
                    and{" "}
                    <a href="#" className="text-[#00478d] hover:underline">Privacy Policy</a>.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-[#424752] text-sm font-semibold disabled:opacity-30 hover:bg-[#edeeef] transition-colors"
            >
              <ChevronLeft size={16} /> Back
            </button>

            {step < steps.length - 1 ? (
              <button
                onClick={() => canAdvance() && setStep((s) => s + 1)}
                disabled={!canAdvance()}
                className="flex items-center gap-2 bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-8 py-3 rounded-xl text-sm font-bold disabled:opacity-40 hover:opacity-90 transition-opacity shadow-lg"
              >
                Continue <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-[#00478d] to-[#005eb8] text-white px-10 py-3 rounded-xl text-sm font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <Check size={16} /> Confirm Booking
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
