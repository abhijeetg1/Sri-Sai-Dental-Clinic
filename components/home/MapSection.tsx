import SectionWrapper from "@/components/shared/SectionWrapper";
import { CLINIC_INFO } from "@/lib/data";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function MapSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionWrapper>
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">Find Us</span>
            <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-4xl font-bold text-[#0F172A] mb-4">
              Visit Our Clinic
            </h2>
            <p className="text-[#64748B]">Conveniently located in Bistupur, Jamshedpur.</p>
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <div className="grid lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md">
            <div className="lg:col-span-3 min-h-[400px] bg-[#F0F9FF] relative">
              {CLINIC_INFO.googleMapsEmbedUrl ? (
                <iframe
                  src={CLINIC_INFO.googleMapsEmbedUrl}
                  width="100%" height="100%"
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sri Sai Dental Clinic Location"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-sky-50 to-cyan-50">
                  <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-[#0EA5E9]" />
                  </div>
                  <div className="text-center px-4">
                    <p className="font-semibold text-[#0F172A] mb-1">Google Map Placeholder</p>
                    <p className="text-sm text-[#64748B]">
                      Set <code className="text-[#0EA5E9] bg-white px-1 rounded">googleMapsEmbedUrl</code> in <code className="text-[#0EA5E9] bg-white px-1 rounded">lib/data.ts</code>
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-2 bg-[#0F172A] text-white p-8 flex flex-col gap-6">
              <div>
                <h3 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-bold mb-1">{CLINIC_INFO.name}</h3>
                <p className="text-slate-400 text-sm">Jamshedpur, Jharkhand</p>
              </div>
              <div className="space-y-4">
                {[
                  { Icon: MapPin, label: "Address", value: CLINIC_INFO.address, href: undefined },
                  { Icon: Phone, label: "Phone", value: CLINIC_INFO.phone, href: `tel:${CLINIC_INFO.phone}` },
                  { Icon: Mail, label: "Email", value: CLINIC_INFO.email, href: `mailto:${CLINIC_INFO.email}` },
                ].map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#0EA5E9]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5 font-medium uppercase tracking-wide">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-slate-300 hover:text-white transition-colors">{value}</a>
                      ) : (
                        <p className="text-sm text-slate-300">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-[#0EA5E9]" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">Hours</p>
                    <p className="text-sm text-slate-300">{CLINIC_INFO.hours.weekdays}</p>
                    <p className="text-sm text-slate-300">{CLINIC_INFO.hours.sunday}</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <a href="/appointment" className="btn-primary w-full justify-center text-sm py-3">Book Appointment</a>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
