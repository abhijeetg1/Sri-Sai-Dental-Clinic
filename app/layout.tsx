import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-loaded",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sri Sai Dental Clinic — Your Smile, Our Priority | Jamshedpur",
    template: "%s | Sri Sai Dental Clinic",
  },
  description:
    "Sri Sai Dental Clinic in Jamshedpur, Jharkhand offers expert dental care — teeth cleaning, whitening, braces, implants, root canal & pediatric dentistry. Book an appointment today.",
  keywords: [
    "dental clinic jamshedpur",
    "dentist jamshedpur",
    "teeth cleaning jharkhand",
    "dental implants jamshedpur",
    "Sri Sai Dental",
  ],
  openGraph: {
    title: "Sri Sai Dental Clinic — Your Smile, Our Priority",
    description:
      "Expert dental care in Jamshedpur, Jharkhand. 2000+ happy patients, 10+ years of experience.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
