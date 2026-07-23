"use client";

import { motion } from "framer-motion";
import courseData from "@/data/course.json";
import { Mail, Clock, MapPin, Award } from "lucide-react";

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Faculty() {
  const { faculty } = courseData;

  return (
    <section
      id="faculty"
      className="relative min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center"
    >
      {/* Background glow blob */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[30vw] h-[30vw] rounded-full bg-brand-pink-primary opacity-10 filter blur-[110px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col mb-16 space-y-4 max-w-2xl text-left select-none">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
          Academic Mentor
        </span>
        <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal">
          Faculty Guidance.
        </h2>
        <p className="text-brand-charcoal/70 font-inter text-base">
          Connect with the course instructor for syllabus consultations, draft critiques, and academic recommendation briefs.
        </p>
      </div>

      {/* Professor Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel-dark rounded-[2.5rem] p-8 md:p-12 border border-white/60 shadow-2xl flex flex-col md:flex-row gap-10 md:gap-12 items-center text-left"
      >
        {/* Profile Image Column */}
        <div className="relative shrink-0 w-44 h-44 sm:w-52 sm:h-52 rounded-[2rem] overflow-hidden bg-gradient-to-tr from-brand-purple via-brand-pink-secondary to-brand-lavender p-1.5 shadow-xl group">
          <div className="w-full h-full rounded-[1.75rem] overflow-hidden bg-brand-bg flex items-center justify-center relative">
            {/* Styled Illustration Avatar */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-pink-primary/20">
              <Award size={64} className="text-brand-purple/75 animate-bounce mb-1" style={{ animationDuration: '3s' }} />
              <span className="font-space font-bold text-xs uppercase tracking-widest text-brand-charcoal/50">
                VIT FACULTY
              </span>
            </div>
            
            {/* Mirror Reflection Overlay */}
            <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 pointer-events-none mix-blend-overlay" />
          </div>
        </div>

        {/* Details Column */}
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-space font-extrabold text-brand-purple tracking-widest uppercase">
              {faculty.role}
            </span>
            <h3 className="text-3xl font-space font-extrabold text-brand-charcoal">
              {faculty.name}
            </h3>
            <p className="text-xs font-space font-medium text-brand-charcoal/60 uppercase tracking-wider">
              {faculty.department} • {faculty.institution}
            </p>
          </div>

          <p className="text-brand-charcoal/70 text-sm font-inter leading-relaxed max-w-xl">
            {faculty.intro}
          </p>

          {/* Contact and Office Hour Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-pink-primary/30">
            {/* Office Hours */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-brand-pink-primary/20 flex justify-center items-center text-brand-pink-secondary shrink-0">
                <Clock size={14} />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-space tracking-wider text-brand-charcoal/40 uppercase">Office Consultation</span>
                <p className="text-xs font-inter text-brand-charcoal/80 font-medium leading-tight">
                  {faculty.officeHours}
                </p>
              </div>
            </div>

            {/* Office Location */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-brand-lavender/30 flex justify-center items-center text-brand-purple shrink-0">
                <MapPin size={14} />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-space tracking-wider text-brand-charcoal/40 uppercase">Location</span>
                <p className="text-xs font-inter text-brand-charcoal/80 font-medium leading-tight">
                  {faculty.officeLocation}
                </p>
              </div>
            </div>
          </div>

          {/* Connect Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`mailto:${faculty.email}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-charcoal text-white hover:bg-brand-charcoal/90 text-xs font-space font-semibold uppercase tracking-wider shadow-md hover:shadow-brand-charcoal/10 transition-all duration-300"
            >
              <Mail size={12} />
              Email Instructor
            </a>
            <a
              href={faculty.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel border border-brand-pink-primary/40 hover:bg-brand-pink-primary/20 text-brand-charcoal text-xs font-space font-semibold uppercase tracking-wider shadow-sm transition-all duration-300"
            >
              <LinkedinIcon size={12} className="text-blue-600" />
              LinkedIn Profile
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
