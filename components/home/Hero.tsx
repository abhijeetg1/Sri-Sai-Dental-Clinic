"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { getNextAvailableSlot } from "@/lib/slots";
import Image from "next/image";

export default function Hero() {
  const [nextSlot, setNextSlot] = useState(() => getNextAvailableSlot());

  // Recalculate every minute so it stays accurate
  useEffect(() => {
    const timer = setInterval(() => {
      setNextSlot(getNextAvailableSlot());
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden gradient-hero pt-16">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#F0F9FF] border border-[#BAE6FD] text-[#0284C7] text-sm font-medium px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse" />
              Now Accepting New Patients
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0F172A] leading-[1.1] mb-6"
            >
              Your{" "}
              <span className="text-gradient">Smile</span>
              {","}
              <br />
              Our{" "}
              <span className="text-gradient">Priority</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[#64748B] leading-relaxed mb-8 max-w-lg"
            >
              Experience world-class dental care at Sri Sai Dental Clinic, Jamshedpur. 
              We combine advanced technology with compassionate care to give you the 
              perfect smile you deserve.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link href="/appointment" id="hero-book-btn" className="btn-primary text-base px-7 py-4">
                <CalendarCheck className="w-5 h-5" />
                Book Appointment
              </Link>
              <Link href="/services" id="hero-services-btn" className="btn-outline text-base px-7 py-4">
                Our Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { value: "25,000+", label: "Happy Patients" },
                { value: "40+", label: "Years Experience" },
                { value: "4.9★", label: "Google Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="text-2xl font-bold text-[#0EA5E9]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#64748B] font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Visual panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-white rounded-3xl shadow-xl p-4 border border-[#E2E8F0]">
                {/* Real clinic image */}
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative">
                  <Image
                    src="https://images.unsplash.com/photo-1593022356769-11f762e25ed9?q=80&w=2070&auto=format&fit=crop"
                    alt="Sri Sai Dental Lab & Clinic — Professional dental care"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Subtle overlay badge on the image */}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-semibold text-[#0F172A]">Accepting Patients</span>
                  </div>
                </div>

                {/* Rating badge */}
                <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl mt-3">
                  <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center">
                    <span className="text-amber-500 text-lg">★</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A] text-sm">4.9 out of 5</p>
                    <p className="text-xs text-[#64748B]">Based on 46 Google reviews</p>
                  </div>
                </div>
              </div>

              {/* Floating badge 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-1/4 bg-white rounded-xl shadow-lg p-3 border border-[#E2E8F0] z-20"
              >
                <p className="text-xs text-[#64748B] font-medium">Next available</p>
                <p className="text-sm font-bold text-[#0EA5E9]">{nextSlot.label} {nextSlot.time}</p>
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-4 bottom-1/4 bg-[#0EA5E9] text-white rounded-xl shadow-lg p-3 z-20"
              >
                <p className="text-xs font-medium opacity-90">Painless</p>
                <p className="text-sm font-bold">Treatment ✓</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 30C1200 60 720 0 360 30C180 45 60 55 0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
