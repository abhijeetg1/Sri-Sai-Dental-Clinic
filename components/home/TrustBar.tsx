"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Award, Star, Clock } from "lucide-react";

const STATS = [
  { icon: Users, value: "25,000+", label: "Happy Patients", color: "text-sky-500" },
  { icon: Award, value: "40+", label: "Years Experience", color: "text-cyan-500" },
  { icon: Star, value: "4.9★", label: "Google Rating", color: "text-amber-500" },
  { icon: Clock, value: "6", label: "Days a Week", color: "text-teal-500" },
];

export default function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="bg-[#0F172A] py-12" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-3">
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <p
                  className={`text-3xl font-bold ${stat.color} mb-1`}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {stat.value}
                </p>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
