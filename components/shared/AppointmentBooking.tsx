"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { User, Stethoscope, CalendarDays, CheckCircle, ChevronRight, ChevronLeft } from "lucide-react";
import { SERVICES, TIME_SLOTS } from "@/lib/data";

// Step schemas
const step1Schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
});

const step2Schema = z.object({
  service: z.string().min(1, "Please select a service"),
});

const step3Schema = z.object({
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time slot"),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;

const STEPS = [
  { label: "Your Info", Icon: User },
  { label: "Service", Icon: Stethoscope },
  { label: "Date & Time", Icon: CalendarDays },
  { label: "Confirm", Icon: CheckCircle },
];

const inputClass =
  "w-full px-4 py-3 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all text-sm";

const labelClass = "block text-sm font-medium text-[#374151] mb-1.5";

export default function AppointmentBooking() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "",
    service: "", date: "", time: "",
  });
  const [done, setDone] = useState(false);

  // Step 1
  const step1 = useForm<Step1Data>({ resolver: zodResolver(step1Schema), defaultValues: { name: formData.name, phone: formData.phone, email: formData.email } });
  // Step 2
  const step2 = useForm<Step2Data>({ resolver: zodResolver(step2Schema), defaultValues: { service: formData.service } });
  // Step 3
  const step3 = useForm<Step3Data>({ resolver: zodResolver(step3Schema), defaultValues: { date: formData.date, time: formData.time } });

  const handleStep1 = step1.handleSubmit((data) => {
    setFormData((f) => ({ ...f, ...data }));
    setCurrentStep(1);
  });

  const handleStep2 = step2.handleSubmit((data) => {
    setFormData((f) => ({ ...f, ...data }));
    setCurrentStep(2);
  });

  const handleStep3 = step3.handleSubmit((data) => {
    setFormData((f) => ({ ...f, ...data }));
    setCurrentStep(3);
  });

  const handleConfirm = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setDone(true);
  };

  if (done) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-16 px-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.5 }}>
          <div className="w-24 h-24 rounded-full bg-green-50 border-4 border-green-200 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-3xl font-bold text-[#0F172A] mb-3">
            Appointment Booked! 🎉
          </h2>
          <p className="text-[#64748B] max-w-md mx-auto mb-2">
            Thank you, <strong>{formData.name}</strong>! Your appointment for <strong>{formData.service}</strong> has been requested.
          </p>
          <p className="text-[#64748B] max-w-md mx-auto mb-8">
            We&apos;ll confirm via call/SMS to <strong>{formData.phone}</strong>. See you on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
          </p>
          <button onClick={() => { setDone(false); setCurrentStep(0); setFormData({ name:"",phone:"",email:"",service:"",date:"",time:"" }); }} className="btn-primary">
            Book Another Appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-10 relative">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-[#E2E8F0] -z-10" />
        {STEPS.map((step, i) => {
          const Icon = step.Icon;
          const isActive = i === currentStep;
          const isDone = i < currentStep;
          return (
            <div key={step.label} className="flex flex-col items-center gap-2 z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                isDone ? "bg-[#0EA5E9] border-[#0EA5E9] text-white" :
                isActive ? "bg-white border-[#0EA5E9] text-[#0EA5E9]" :
                "bg-white border-[#E2E8F0] text-[#94A3B8]"
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium hidden sm:block ${isActive ? "text-[#0EA5E9]" : isDone ? "text-[#0EA5E9]" : "text-[#94A3B8]"}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step panels */}
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8">
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold text-[#0F172A] mb-6">Personal Information</h2>
              <form onSubmit={handleStep1} className="space-y-5">
                <div>
                  <label className={labelClass}>Full Name <span className="text-red-500">*</span></label>
                  <input {...step1.register("name")} id="appt-name" type="text" placeholder="Your full name" className={inputClass} />
                  {step1.formState.errors.name && <p className="text-red-500 text-xs mt-1">{step1.formState.errors.name.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Phone Number <span className="text-red-500">*</span></label>
                  <input {...step1.register("phone")} id="appt-phone" type="tel" placeholder="+91 XXXXX XXXXX" className={inputClass} />
                  {step1.formState.errors.phone && <p className="text-red-500 text-xs mt-1">{step1.formState.errors.phone.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Email Address <span className="text-red-500">*</span></label>
                  <input {...step1.register("email")} id="appt-email" type="email" placeholder="your@email.com" className={inputClass} />
                  {step1.formState.errors.email && <p className="text-red-500 text-xs mt-1">{step1.formState.errors.email.message}</p>}
                </div>
                <button id="step1-next" type="submit" className="btn-primary w-full justify-center py-3.5">
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8">
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold text-[#0F172A] mb-6">Select a Service</h2>
              <form onSubmit={handleStep2} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES.map((s) => {
                    const Icon = s.icon;
                    const selected = step2.watch("service") === s.title;
                    return (
                      <label
                        key={s.id}
                        htmlFor={`service-${s.id}`}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          selected ? "border-[#0EA5E9] bg-[#F0F9FF]" : "border-[#E2E8F0] hover:border-[#BAE6FD]"
                        }`}
                      >
                        <input {...step2.register("service")} id={`service-${s.id}`} type="radio" value={s.title} className="sr-only" />
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${selected ? "gradient-primary" : "bg-[#F8FAFC]"}`}>
                          <Icon className={`w-5 h-5 ${selected ? "text-white" : "text-[#64748B]"}`} />
                        </div>
                        <span className={`text-sm font-medium ${selected ? "text-[#0EA5E9]" : "text-[#374151]"}`}>{s.title}</span>
                      </label>
                    );
                  })}
                </div>
                {step2.formState.errors.service && <p className="text-red-500 text-xs">{step2.formState.errors.service.message}</p>}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setCurrentStep(0)} className="btn-outline flex-1 justify-center py-3">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button id="step2-next" type="submit" className="btn-primary flex-1 justify-center py-3">
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8">
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold text-[#0F172A] mb-6">Choose Date & Time</h2>
              <form onSubmit={handleStep3} className="space-y-5">
                <div>
                  <label className={labelClass}>Preferred Date <span className="text-red-500">*</span></label>
                  <input {...step3.register("date")} id="appt-date" type="date" className={inputClass} min={new Date().toISOString().split("T")[0]} />
                  {step3.formState.errors.date && <p className="text-red-500 text-xs mt-1">{step3.formState.errors.date.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Preferred Time Slot <span className="text-red-500">*</span></label>
                  <div className="grid grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const selected = step3.watch("time") === slot;
                      return (
                        <label
                          key={slot}
                          htmlFor={`slot-${slot}`}
                          className={`text-center py-2 px-1 rounded-lg border-2 text-xs font-medium cursor-pointer transition-all ${
                            selected ? "border-[#0EA5E9] bg-[#0EA5E9] text-white" : "border-[#E2E8F0] text-[#374151] hover:border-[#BAE6FD]"
                          }`}
                        >
                          <input {...step3.register("time")} id={`slot-${slot}`} type="radio" value={slot} className="sr-only" />
                          {slot}
                        </label>
                      );
                    })}
                  </div>
                  {step3.formState.errors.time && <p className="text-red-500 text-xs mt-1">{step3.formState.errors.time.message}</p>}
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setCurrentStep(1)} className="btn-outline flex-1 justify-center py-3">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button id="step3-next" type="submit" className="btn-primary flex-1 justify-center py-3">
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div key="step4" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8">
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold text-[#0F172A] mb-6">Confirm Appointment</h2>
              <div className="bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] p-6 mb-6 space-y-4">
                {[
                  { label: "Name", value: formData.name },
                  { label: "Phone", value: formData.phone },
                  { label: "Email", value: formData.email },
                  { label: "Service", value: formData.service },
                  { label: "Date", value: formData.date },
                  { label: "Time", value: formData.time },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#64748B] font-medium">{label}</span>
                    <span className="text-[#0F172A] font-semibold">{value}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#94A3B8] mb-6">
                By confirming, you agree that we may contact you to finalize your appointment. We will send a confirmation to your phone number.
              </p>
              <div className="flex gap-3">
                <button type="button" onClick={() => setCurrentStep(2)} className="btn-outline flex-1 justify-center py-3">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <button id="confirm-appointment" onClick={handleConfirm} className="btn-primary flex-1 justify-center py-3">
                  <CheckCircle className="w-4 h-4" /> Confirm Booking
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
