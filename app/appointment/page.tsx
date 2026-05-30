import type { Metadata } from "next";
import SectionWrapper from "@/components/shared/SectionWrapper";
import AppointmentBooking from "@/components/shared/AppointmentBooking";
import { CLINIC_INFO } from "@/lib/data";
import { Phone, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Book a dental appointment online at Sri Sai Dental Clinic, Jamshedpur. Choose your service, date, and time in minutes.",
  openGraph: { title: "Book Appointment | Sri Sai Dental Clinic" },
};

export default function AppointmentPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero pt-28 pb-16">
        <div className="container-custom text-center">
          <SectionWrapper>
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
              Easy Online Booking
            </span>
            <h1
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl font-bold text-[#0F172A] mb-4"
            >
              Book an Appointment
            </h1>
            <p className="text-[#64748B] max-w-xl mx-auto text-lg">
              Schedule your visit in just a few steps. We&apos;ll confirm your appointment via call or SMS.
            </p>
          </SectionWrapper>
        </div>
      </section>

      {/* Booking form */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Form (takes 2/3) */}
            <div className="lg:col-span-2">
              <SectionWrapper>
                <AppointmentBooking />
              </SectionWrapper>
            </div>

            {/* Sidebar info */}
            <div className="space-y-5">
              <SectionWrapper delay={0.1}>
                <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6">
                  <h3
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-lg font-bold text-[#0F172A] mb-4"
                  >
                    Clinic Info
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F0F9FF] flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-[#0EA5E9]" />
                      </div>
                      <p className="text-sm text-[#64748B]">{CLINIC_INFO.address}</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F0F9FF] flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4 text-[#0EA5E9]" />
                      </div>
                      <a href={`tel:${CLINIC_INFO.phone}`} className="text-sm text-[#64748B] hover:text-[#0EA5E9] transition-colors">
                        {CLINIC_INFO.phone}
                      </a>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F0F9FF] flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-[#0EA5E9]" />
                      </div>
                      <div className="text-sm text-[#64748B]">
                        <p>{CLINIC_INFO.hours.weekdays}</p>
                        <p>{CLINIC_INFO.hours.sunday}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SectionWrapper>

              <SectionWrapper delay={0.15}>
                <div className="bg-[#0F172A] rounded-2xl p-6 text-white">
                  <h3
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-lg font-bold mb-2"
                  >
                    Prefer to call?
                  </h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Our team is available Mon–Sat, 9 AM to 8 PM.
                  </p>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="btn-primary w-full justify-center text-sm py-3">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                </div>
              </SectionWrapper>

              <SectionWrapper delay={0.2}>
                <div className="bg-[#F0F9FF] rounded-2xl border border-[#BAE6FD] p-6">
                  <h3
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-lg font-bold text-[#0F172A] mb-2"
                  >
                    What to Expect
                  </h3>
                  <ul className="space-y-2.5">
                    {[
                      "Confirmation call within 2 hours",
                      "Arrive 10 mins before your slot",
                      "Bring any previous dental records",
                      "Free consultation for new patients",
                    ].map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-sm text-[#374151]">
                        <span className="text-[#0EA5E9] mt-0.5">✓</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionWrapper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
