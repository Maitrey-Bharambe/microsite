"use client";

import { useState } from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Base UI utilities
import Loader from "@/components/ui/Loader";
import BackgroundEffects from "@/components/ui/BackgroundEffects";
import Navbar from "@/components/ui/Navbar";

// Core sections
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import CourseJourney from "@/components/landing/CourseJourney";
import AssignmentMap from "@/components/assignments/AssignmentMap";
import Timeline from "@/components/timeline/Timeline";
import Resources from "@/components/resources/Resources";
import Faculty from "@/components/landing/Faculty";
import Contact from "@/components/landing/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* 1. Loading Entrance Screen */}
      <Loader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <ReactLenis root>
          {/* 3. Ambient Background Layers */}
          <BackgroundEffects />

          {/* 4. Glassmorphic Navigation */}
          <Navbar />

          {/* 5. Main Storytelling Scroll Body */}
          <main className="relative z-10 w-full min-h-screen text-brand-charcoal overflow-hidden">
            {/* Sections */}
            <Hero />
            <About />
            <CourseJourney />
            <AssignmentMap />
            <Timeline />
            <Resources />
            <Faculty />
            <Contact />

            {/* 6. Premium Footer */}
            <footer className="relative w-full py-16 px-6 border-t border-brand-pink-primary/30 bg-white/20 backdrop-blur-sm z-10">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
                {/* Brand Column */}
                <div className="space-y-4">
                  <span className="font-space font-bold text-xl tracking-wider text-brand-charcoal">
                    VIT <span className="text-brand-purple">TBW</span>
                  </span>
                  <p className="text-xs font-inter text-brand-charcoal/60 leading-relaxed">
                    Technical & Business Writing curriculum for engineering students at Vidyalankar Institute of Technology.
                  </p>
                </div>

                {/* Course Details */}
                <div className="space-y-3">
                  <h4 className="text-xs font-space font-bold uppercase tracking-wider text-brand-purple">
                    Curriculum
                  </h4>
                  <ul className="text-xs font-inter text-brand-charcoal/70 space-y-2">
                    <li>Semester III (Second Year)</li>
                    <li>Syllabus Scheme v1.0</li>
                    <li>Course Code: TBW301</li>
                  </ul>
                </div>

                {/* Institution Details */}
                <div className="space-y-3">
                  <h4 className="text-xs font-space font-bold uppercase tracking-wider text-brand-purple">
                    Department
                  </h4>
                  <ul className="text-xs font-inter text-brand-charcoal/70 space-y-2">
                    <li>Humanities & Applied Sciences</li>
                    <li>Vidyalankar Institute of Technology</li>
                    <li>Wadala, Mumbai, India</li>
                  </ul>
                </div>

                {/* Made with love */}
                <div className="space-y-3 md:text-right md:flex md:flex-col md:items-end">
                  <h4 className="text-xs font-space font-bold uppercase tracking-wider text-brand-purple">
                    Credits
                  </h4>
                  <p className="text-xs font-inter text-brand-charcoal/70">
                    Designed & Crafted with ❤️
                  </p>
                  <p className="text-[10px] font-space text-brand-charcoal/40 uppercase tracking-widest mt-2">
                    © 2026 VIT. All rights reserved.
                  </p>
                </div>
              </div>
            </footer>
          </main>
        </ReactLenis>
      )}
    </>
  );
}
