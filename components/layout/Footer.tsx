import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { CLINIC_INFO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="Sri Sai Dental Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-bold leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>
                  Sri Sai Dental Lab & Clinic
                </p>
                <p className="text-xs text-slate-400">Sonari, Jamshedpur</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your smile is our priority. Providing exceptional dental care in Jamshedpur since 2012.
            </p>
            <div className="flex gap-3">
              <a
                href={CLINIC_INFO.social.facebook}
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0EA5E9] transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={CLINIC_INFO.social.instagram}
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#0EA5E9] transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={CLINIC_INFO.social.whatsapp}
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#25D366] transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/appointment", label: "Book Appointment" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {[
                "Teeth Cleaning",
                "Teeth Whitening",
                "Braces & Aligners",
                "Root Canal",
                "Dental Implants",
                "Pediatric Dentistry",
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-2.5 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="flex gap-2.5 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0EA5E9] flex-shrink-0" />
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex gap-2.5 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0EA5E9] flex-shrink-0" />
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex gap-2.5 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                <div>
                  <p>{CLINIC_INFO.hours.weekdays}</p>
                  <p>{CLINIC_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Sri Sai Dental Lab &amp; Clinic. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Website designed by{" "}
            <span className="text-slate-400 font-medium">Abhijeet Gorai</span>
            {" "}|{" "}
            <span className="text-slate-400">Cloud DevOps Engineer</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
