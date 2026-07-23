"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [activeSection, setActiveSection] = useState("hero");

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "journey", label: "Journey" },
    { id: "assignments", label: "Assignments" },
    { id: "timeline", label: "Timeline" },
    { id: "resources", label: "Resources" },
    { id: "faculty", label: "Faculty" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Section spy
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-brand-bg/85 backdrop-blur-md border-b border-brand-pink-primary/45 shadow-sm"
          : "py-6 bg-transparent"
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* VIT Branding */}
        <div 
          onClick={() => handleNavClick("hero")}
          className="flex flex-col cursor-pointer select-none group"
        >
          <span className="font-space font-bold text-lg leading-tight tracking-wider text-brand-charcoal">
            VIT <span className="text-brand-purple">TBW</span>
          </span>
          <span className="text-[9px] font-space tracking-widest text-brand-charcoal/50 uppercase group-hover:text-brand-pink-secondary transition-colors">
            Semester III
          </span>
        </div>

        {/* Dynamic Capsule Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/35 backdrop-blur-sm p-1 rounded-full border border-brand-pink-primary/20">
          {navLinks.map((link) => (
            <div
              key={link.id}
              className="relative px-4 py-1.5 text-sm font-space font-medium tracking-wide text-brand-charcoal/80 cursor-pointer select-none transition-colors duration-200"
              onMouseEnter={() => setHoveredLink(link.id)}
              onMouseLeave={() => setHoveredLink(null)}
              onClick={() => handleNavClick(link.id)}
            >
              {/* Hover capsule indicator */}
              {hoveredLink === link.id && (
                <motion.div
                  layoutId="hoverCapsule"
                  className="absolute inset-0 bg-brand-pink-primary/40 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}

              {/* Active dot indicator */}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-purple"
                />
              )}

              <span className={activeSection === link.id ? "text-brand-charcoal font-semibold" : ""}>
                {link.label}
              </span>
            </div>
          ))}
        </nav>

        {/* CTA Button */}
        <button
          onClick={() => handleNavClick("assignments")}
          className="px-5 py-2 text-xs font-space font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-brand-pink-secondary to-brand-purple text-brand-charcoal border border-white/40 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Learning Map
        </button>
      </div>
    </motion.header>
  );
}
