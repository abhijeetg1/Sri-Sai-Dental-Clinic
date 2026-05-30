import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ReviewsSection from "@/components/home/ReviewsSection";
import MapSection from "@/components/home/MapSection";
import AppointmentCTA from "@/components/home/AppointmentCTA";

export const metadata: Metadata = {
  title: "Sri Sai Dental Clinic — Your Smile, Our Priority | Jamshedpur",
  description:
    "Sri Sai Dental Clinic in Jamshedpur offers expert dental care. Teeth cleaning, whitening, braces, root canal, implants & pediatric dentistry. Book today!",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <ReviewsSection />
      <MapSection />
      <AppointmentCTA />
    </>
  );
}
