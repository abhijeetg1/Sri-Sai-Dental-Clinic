import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export default function AppointmentCTA() {
  return (
    <section className="relative overflow-hidden gradient-primary py-20 text-center">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Ready for a Healthier Smile?
          </h2>
          <p className="text-sky-100 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
            Book your appointment today and take the first step towards perfect oral health. Our team is ready to care for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/appointment" id="cta-book-btn" className="btn-outline-white text-base px-8 py-4">
              <CalendarCheck className="w-5 h-5" />
              Book Appointment Now
            </Link>
            <a href="tel:+919801339938" className="btn-outline-white text-base px-8 py-4">
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
