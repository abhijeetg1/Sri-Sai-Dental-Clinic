import type { Metadata } from "next";
import Image from "next/image";
import SectionWrapper from "@/components/shared/SectionWrapper";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import ServicesGrid from "@/components/shared/ServicesGrid";

export const metadata: Metadata = {
  title: "Dental Services",
  description:
    "Explore all dental services at Sri Sai Dental Clinic — teeth cleaning, whitening, braces, root canal, implants, and pediatric dentistry in Jamshedpur.",
  openGraph: { title: "Dental Services | Sri Sai Dental Clinic" },
};

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="relative gradient-hero pt-32 pb-20 overflow-hidden">
        {/* Background Image Banner with low opacity */}
        <div className="absolute inset-0 z-0 opacity-[0.25] pointer-events-none">
          <Image
            src="https://images.unsplash.com/photo-1663182245833-7dd667277043?q=80&w=1099&auto=format&fit=crop"
            alt="Beautiful smile backdrop"
            fill
            className="object-cover object-[center_60%]"
            priority
            sizes="100vw"
          />
        </div>
        {/* Subtle white fade overlay at the bottom to blend with the body content */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />

        <div className="container-custom relative z-10 text-center">
          <SectionWrapper>
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
              What We Offer
            </span>
            <h1
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl font-bold text-[#0F172A] mb-4"
            >
              Our Dental Services
            </h1>
            <p className="text-[#64748B] max-w-2xl mx-auto text-lg leading-relaxed">
              Comprehensive dental care for every need — from routine cleanings to 
              advanced restorative and cosmetic procedures.
            </p>
          </SectionWrapper>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ServicesGrid />
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
