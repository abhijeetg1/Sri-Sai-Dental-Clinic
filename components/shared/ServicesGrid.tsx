"use client";

import { useLayoutEffect, useRef } from "react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import ServiceCard from "@/components/shared/ServiceCard";
import { SERVICES } from "@/lib/data";

export default function ServicesGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const equalize = () => {
      if (!gridRef.current) return;
      const cards = Array.from(
        gridRef.current.querySelectorAll<HTMLElement>("[data-service-card]")
      );
      // Reset so we measure natural heights
      cards.forEach((c) => (c.style.minHeight = ""));
      // Find the tallest
      const maxH = Math.max(...cards.map((c) => c.getBoundingClientRect().height));
      // Apply to all
      cards.forEach((c) => (c.style.minHeight = `${maxH}px`));
    };

    equalize();
    window.addEventListener("resize", equalize);
    return () => window.removeEventListener("resize", equalize);
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {SERVICES.map((service, i) => (
        <div key={service.id} id={service.id} data-service-card>
          <SectionWrapper delay={i * 0.08} className="h-full">
            <ServiceCard service={service} variant="full" />
          </SectionWrapper>
        </div>
      ))}
    </div>
  );
}
