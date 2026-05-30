import SectionWrapper from "@/components/shared/SectionWrapper";
import ServiceCard from "@/components/shared/ServiceCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";

export default function ServicesGrid() {
  return (
    <section className="section-padding bg-[#F8FAFC]">
      <div className="container-custom">
        <SectionWrapper>
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
              What We Offer
            </span>
            <h2
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl font-bold text-[#0F172A] mb-4"
            >
              Our Dental Services
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto leading-relaxed">
              From routine checkups to advanced restorative procedures, we offer 
              comprehensive dental care for the whole family under one roof.
            </p>
          </div>
        </SectionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 items-stretch">
          {SERVICES.map((service, i) => (
            <SectionWrapper key={service.id} delay={i * 0.08} className="h-full">
              <ServiceCard service={service} />
            </SectionWrapper>
          ))}
        </div>

        <SectionWrapper>
          <div className="text-center">
            <Link
              href="/services"
              className="btn-outline inline-flex"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
