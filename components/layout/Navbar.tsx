"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0]"
        : "bg-white/80 backdrop-blur-sm"
        }`}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] origin-left z-50"
        style={{ scaleX }}
      />
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl overflow-hidden group-hover:scale-105 transition-transform shadow-sm flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Sri Sai Dental Logo"
                width={44}
                height={44}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className="text-[#0F172A] font-bold text-base leading-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Sri Sai Dental
              </span>
              <span className="text-[#64748B] text-xs leading-tight">
                Lab & Clinic, Sonari
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 rounded-lg text-sm font-medium transition-colors text-[#374151] hover:text-[#0EA5E9] z-10"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 bg-[#F0F9FF] rounded-lg -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={isActive ? "text-[#0EA5E9] font-semibold" : ""}>
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919801339938"
              className="flex items-center gap-1.5 text-sm text-[#64748B] hover:text-[#0EA5E9] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 98013 39938</span>
            </a>
            <Link href="/appointment" className="btn-primary text-sm py-2.5 px-5">
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#374151] hover:bg-[#F8FAFC] transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white border-t border-[#E2E8F0]"
          >
            <div className="container-custom py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative px-4 py-3 rounded-lg text-sm font-medium transition-colors text-[#374151] hover:text-[#0EA5E9] z-10 block"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeMobileNav"
                        className="absolute inset-0 bg-[#F0F9FF] rounded-lg -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={isActive ? "text-[#0EA5E9] font-semibold" : ""}>
                      {link.label}
                    </span>
                  </Link>
                );
              })}
              <div className="pt-3 flex flex-col gap-2">
                <a
                  href="tel:+919801339938"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-[#64748B]"
                >
                  <Phone className="w-4 h-4" />
                  +91 98013 39938
                </a>
                <Link href="/appointment" className="btn-primary text-sm justify-center">
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
