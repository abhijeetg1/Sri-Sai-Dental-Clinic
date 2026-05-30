import SectionWrapper from "@/components/shared/SectionWrapper";
import ReviewCard from "@/components/shared/ReviewCard";
import { REVIEWS, CLINIC_INFO } from "@/lib/data";
import { ExternalLink } from "lucide-react";

export default function ReviewsSection() {
  return (
    <section className="section-padding bg-[#F8FAFC]">
      <div className="container-custom">
        <SectionWrapper>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-sm font-semibold text-[#0EA5E9] uppercase tracking-wider mb-3">
                Patient Reviews
              </span>
              <h2
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-4xl font-bold text-[#0F172A] mb-3"
              >
                What Our Patients Say
              </h2>
              <p className="text-[#64748B] max-w-lg">
                Don&apos;t just take our word for it — hear from our happy patients.
              </p>
            </div>

            {/* Google Rating Badge */}
            <div className="flex-shrink-0 bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 flex items-center gap-4">
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(s => (
                    <span key={s} className="text-amber-400 text-lg">★</span>
                  ))}
                </div>
                <p className="font-bold text-[#0F172A] text-lg leading-none">4.9</p>
                <p className="text-xs text-[#64748B]">Based on 46 reviews</p>
              </div>
              <div className="text-right">
                <div className="w-10 h-10 rounded-full bg-[#F0F9FF] flex items-center justify-center">
                  <svg viewBox="0 0 48 48" className="w-6 h-6">
                    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                    <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
                  </svg>
                </div>
                <p className="text-xs text-[#64748B] mt-1">Google</p>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Horizontal scroll reviews */}
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
          {REVIEWS.map((review, i) => (
            <SectionWrapper key={review.id} delay={i * 0.08}>
              <ReviewCard review={review} />
            </SectionWrapper>
          ))}
        </div>

        <SectionWrapper>
          <div className="mt-8 text-center">
            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex"
            >
              Read All Reviews on Google
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
