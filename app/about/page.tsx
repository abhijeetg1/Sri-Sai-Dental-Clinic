import type { Metadata } from "next";
import Image from "next/image";
import SectionWrapper from "@/components/shared/SectionWrapper";
import DoctorCard from "@/components/shared/DoctorCard";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import { DOCTORS, WHY_CHOOSE_US } from "@/lib/data";
import { Heart, Target, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sri Sai Dental Clinic — our story, mission, values, and the expert dental team serving Jamshedpur for over 10 years.",
  openGraph: { title: "About Us | Sri Sai Dental Clinic" },
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero pt-28 pb-16">
        <div className="container-custom text-center">
          <SectionWrapper>
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
              Our Story
            </span>
            <h1
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl font-bold text-[#0F172A] mb-4"
            >
              About Sri Sai Dental Clinic
            </h1>
            <p className="text-[#64748B] max-w-2xl mx-auto text-lg">
              Dedicated to transforming smiles and changing lives through exceptional dental care since 2012.
            </p>
          </SectionWrapper>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SectionWrapper direction="left">
              <div className="space-y-5">
                <span className="text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider">Our Story</span>
                <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-4xl font-bold text-[#0F172A]">
                  Dental Care Since 2012
                </h2>
                <p className="text-[#64748B] leading-relaxed">
                  Sri Sai Dental Lab &amp; Clinic has been serving the people of Jamshedpur since 2012. What started as a trusted local practice has grown into one of the region&apos;s most reputed clinics, built on clinical excellence, patient care, and community trust.
                </p>
                <p className="text-[#64748B] leading-relaxed">
                  With Dr. Rimjhim Pandey leading the dental team and senior lab technicians Mr. Jitendra Gorai and Mr. Manmohan Sahu each bringing 40+ years of technical mastery, we offer an unmatched depth of expertise under one roof.
                </p>
                <p className="text-[#64748B] leading-relaxed">
                  We believe that a healthy smile is more than just teeth — it&apos;s confidence, health, and happiness. Every patient who walks through our doors is treated like family, with personalized care and genuine compassion.
                </p>
              </div>
            </SectionWrapper>

            <SectionWrapper delay={0.15} direction="right">
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                {/* Smile image */}
                <div className="relative aspect-[4/5]">
                  <Image
                    src="https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?q=80&w=1170&auto=format&fit=crop"
                    alt="Happy patient with a beautiful smile after dental care"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Dark gradient overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                </div>
                {/* Floating stat badges */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                  <p style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold text-[#0EA5E9]">25,000+</p>
                  <p className="text-xs text-[#64748B] font-medium">Happy Patients</p>
                </div>
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                  <p style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold text-[#0EA5E9]">4.9★</p>
                  <p className="text-xs text-[#64748B] font-medium">Google Rating</p>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg flex justify-between">
                  <div className="text-center">
                    <p style={{ fontFamily: "var(--font-playfair)" }} className="text-xl font-bold text-[#0EA5E9]">Since 2012</p>
                    <p className="text-xs text-[#64748B] font-medium">Trusted Since</p>
                  </div>
                  <div className="w-px bg-[#E2E8F0]" />
                  <div className="text-center">
                    <p style={{ fontFamily: "var(--font-playfair)" }} className="text-xl font-bold text-[#0EA5E9]">15+</p>
                    <p className="text-xs text-[#64748B] font-medium">Services</p>
                  </div>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </div>
      </section>

      {/* Mission / Values */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-custom">
          <SectionWrapper>
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3 block">Our Values</span>
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-4xl font-bold text-[#0F172A]">
                Mission & Vision
              </h2>
            </div>
          </SectionWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { Icon: Heart, title: "Our Mission", text: "To provide the highest quality dental care in a warm, comfortable environment, making every patient feel valued, heard, and genuinely cared for." },
              { Icon: Target, title: "Our Goal", text: "To be Jamshedpur's most trusted dental clinic by consistently delivering excellent outcomes, using the latest technology, and maintaining the highest standards of safety." },
              { Icon: Eye, title: "Our Vision", text: "A Jamshedpur where every family has access to exceptional dental care and understands the importance of oral health as a pillar of overall wellbeing." },
            ].map((item, i) => (
              <SectionWrapper key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-[12px] border border-[#E2E8F0] p-7 h-full">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <item.Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-playfair)" }} className="text-xl font-bold text-[#0F172A] mb-3">{item.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{item.text}</p>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionWrapper>
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3 block">Meet the Team</span>
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-4xl font-bold text-[#0F172A] mb-4">
                Our Expert Dentists
              </h2>
              <p className="text-[#64748B] max-w-xl mx-auto">
                Qualified, experienced, and passionate about delivering the best dental care.
              </p>
            </div>
          </SectionWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {DOCTORS.map((doctor, i) => (
              <SectionWrapper key={doctor.id} delay={i * 0.1}>
                <DoctorCard doctor={doctor} />
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-custom">
          <SectionWrapper>
            <div className="text-center mb-12">
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-4xl font-bold text-[#0F172A] mb-4">
                What Sets Us Apart
              </h2>
            </div>
          </SectionWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = item.icon;
              return (
                <SectionWrapper key={item.title} delay={i * 0.1}>
                  <div className="bg-white rounded-[12px] border border-[#E2E8F0] p-6 text-center h-full">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 style={{ fontFamily: "var(--font-playfair)" }} className="text-lg font-bold text-[#0F172A] mb-2">{item.title}</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">{item.description}</p>
                  </div>
                </SectionWrapper>
              );
            })}
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}