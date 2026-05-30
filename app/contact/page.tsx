import type { Metadata } from "next";
import SectionWrapper from "@/components/shared/SectionWrapper";
import ContactForm from "@/components/shared/ContactForm";
import { CLINIC_INFO } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sri Sai Dental Lab & Clinic in Jamshedpur. Call, email, or send us a message. Located in Sonari, Jamshedpur, Jharkhand.",
  openGraph: { title: "Contact Us | Sri Sai Dental Lab & Clinic" },
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero pt-28 pb-16">
        <div className="container-custom text-center">
          <SectionWrapper>
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
              Get In Touch
            </span>
            <h1
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl font-bold text-[#0F172A] mb-4"
            >
              Contact Us
            </h1>
            <p className="text-[#64748B] max-w-xl mx-auto text-lg">
              Have a question or want to book an appointment? We&apos;d love to hear from you.
            </p>
          </SectionWrapper>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                Icon: Phone,
                label: "Phone",
                value: CLINIC_INFO.phone,
                href: `tel:${CLINIC_INFO.phone}`,
                sub: "Call us anytime",
              },
              {
                Icon: Mail,
                label: "Email",
                value: CLINIC_INFO.email,
                href: `mailto:${CLINIC_INFO.email}`,
                sub: "We reply within 24h",
              },
              {
                Icon: MapPin,
                label: "Address",
                value: CLINIC_INFO.address,
                href: undefined,
                sub: "Sonari, Jamshedpur",
              },
              {
                Icon: Clock,
                label: "Hours",
                value: CLINIC_INFO.hours.weekdays,
                href: undefined,
                sub: CLINIC_INFO.hours.sunday,
              },
            ].map(({ Icon, label, value, href, sub }) => (
              <SectionWrapper key={label}>
                <div className="bg-[#F8FAFC] rounded-[12px] border border-[#E2E8F0] p-6 text-center h-full">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs font-semibold text-[#0EA5E9] uppercase tracking-wider mb-2">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-medium text-[#0F172A] hover:text-[#0EA5E9] transition-colors block"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[#0F172A]">{value}</p>
                  )}
                  <p className="text-xs text-[#94A3B8] mt-1">{sub}</p>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding bg-[#F8FAFC]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Form */}
            <SectionWrapper>
              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2
                      style={{ fontFamily: "var(--font-playfair)" }}
                      className="text-2xl font-bold text-[#0F172A]"
                    >
                      Send a Message
                    </h2>
                    <p className="text-sm text-[#64748B]">We&apos;ll respond within 24 hours</p>
                  </div>
                </div>
                <ContactForm />
              </div>
            </SectionWrapper>

            {/* Map */}
            <SectionWrapper delay={0.15}>
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm h-full min-h-[500px] bg-gradient-to-br from-sky-50 to-cyan-50 relative">
                {CLINIC_INFO.googleMapsEmbedUrl ? (
                  <iframe
                    src={CLINIC_INFO.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Sri Sai Dental Clinic Map"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-[#0EA5E9]" />
                    </div>
                    <p className="font-semibold text-[#0F172A]">Google Map</p>
                    <p className="text-sm text-[#64748B] text-center px-8">
                      Add embed URL to{" "}
                      <code className="text-[#0EA5E9] bg-white px-1.5 py-0.5 rounded text-xs">
                        lib/data.ts
                      </code>
                    </p>
                  </div>
                )}
              </div>
            </SectionWrapper>
          </div>
        </div>
      </section>
    </>
  );
}
