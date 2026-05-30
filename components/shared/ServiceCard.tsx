import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import TiltWrapper from "./TiltWrapper";

interface ServiceCardProps {
  service: {
    id: string;
    icon: LucideIcon;
    title: string;
    shortDesc: string;
    bullets?: string[];
    priceRange?: string;
    duration?: string;
    description?: string;
  };
  variant?: "compact" | "full";
}

export default function ServiceCard({
  service,
  variant = "compact",
}: ServiceCardProps) {
  const Icon = service.icon;

  if (variant === "full") {
    return (
      <div className="bg-white rounded-[12px] border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden card-hover h-full flex flex-col">
        <div className="p-8 flex flex-col flex-1">
          <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6">
            <Icon className="w-7 h-7 text-white" />
          </div>
          <h3
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-2xl font-bold text-[#0F172A] mb-3"
          >
            {service.title}
          </h3>
          <p className="text-[#64748B] mb-6 leading-relaxed line-clamp-3">
            {service.description}
          </p>

          {service.bullets && (
            <ul className="space-y-2 mb-6">
              {service.bullets.map((bullet, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-[#374151]">
                  <Check className="w-4 h-4 text-[#0EA5E9] flex-shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] mt-auto">
            <div>
              {service.priceRange && (
                <p className="text-sm text-[#64748B]">
                  Starting from{" "}
                  <span className="font-semibold text-[#0EA5E9]">
                    {service.priceRange}
                  </span>
                </p>
              )}
              {service.duration && (
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  Duration: {service.duration}
                </p>
              )}
            </div>
            <Link href="/appointment" className="btn-primary text-sm py-2.5 px-4">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <TiltWrapper className="h-full">
      <div className="bg-white rounded-[12px] border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-300 p-8 card-hover group h-full flex flex-col">
        <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-white" />
        </div>
        <h3
          style={{ fontFamily: "var(--font-playfair)" }}
          className="text-2xl font-bold text-[#0F172A] mb-3"
        >
          {service.title}
        </h3>
        <p className="text-[#64748B] text-base leading-relaxed mb-5 flex-1">
          {service.shortDesc}
        </p>
        <Link
          href={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0EA5E9] hover:text-[#0284C7] transition-colors"
        >
          Learn More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </TiltWrapper>
  );
}
