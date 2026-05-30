import SectionWrapper from "@/components/shared/SectionWrapper";
import { WHY_CHOOSE_US } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionWrapper>
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
              Why Us
            </span>
            <h2
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl font-bold text-[#0F172A] mb-4"
            >
              Why Choose Sri Sai Dental?
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto">
              We are committed to delivering exceptional dental care with a patient-first approach.
            </p>
          </div>
        </SectionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = item.icon;
            return (
              <SectionWrapper key={item.title} delay={i * 0.1}>
                <div className="group p-6 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#BAE6FD] hover:bg-[#F0F9FF] transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-xl font-bold text-[#0F172A] mb-2"
                  >
                    {item.title}
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SectionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
