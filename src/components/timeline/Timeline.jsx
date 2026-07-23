"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import assignmentsData from "@/data/assignments.json";
import AssignmentModal from "../assignments/AssignmentModal";
import { 
  Calendar, CheckCircle, Clock, Lock, 
  ArrowLeft, ArrowRight, BookOpen, Mail, 
  AlertCircle, HelpCircle, FileText, Compass, 
  Eye, Cpu, Briefcase, Users, Clipboard, GraduationCap 
} from "lucide-react";

const IconMap = {
  Mail, AlertCircle, HelpCircle, FileText, Compass, 
  Eye, Cpu, Briefcase, Users, Clipboard, GraduationCap
};

export default function Timeline() {
  const scrollRef = useRef(null);
  const [selectedAsn, setSelectedAsn] = useState(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.5 
        : scrollLeft + clientWidth * 0.5;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section
      id="timeline"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-brand-purple/10 filter blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 select-none">
        <div className="space-y-4 max-w-2xl text-left">
          <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
            Semester Schedule
          </span>
          <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal">
            Weekly Deliverables.
          </h2>
          <p className="text-brand-charcoal/70 font-inter text-base">
            Track weekly milestones across the semester. Current active deliverables are highlighted; upcoming items unlock dynamically.
          </p>
        </div>

        {/* Scroll Controls */}
        <div className="flex gap-3">
          <button
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full glass-panel border border-brand-pink-primary/40 flex justify-center items-center text-brand-charcoal hover:bg-brand-pink-primary/20 active:scale-95 transition-all"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full glass-panel border border-brand-pink-primary/40 flex justify-center items-center text-brand-charcoal hover:bg-brand-pink-primary/20 active:scale-95 transition-all"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Timeline track container */}
      <div className="relative">
        {/* Horizontal Connector Line */}
        <div className="absolute top-[48px] left-0 right-0 h-[3px] bg-brand-pink-primary/30 z-0" />
        
        {/* Active connection progress line */}
        <div className="absolute top-[48px] left-0 w-[45%] h-[3px] bg-gradient-to-r from-brand-purple to-brand-pink-secondary z-0 shadow-[0_0_8px_rgba(247,194,223,0.5)]" />

        {/* Horizontal scroll elements */}
        <div
          ref={scrollRef}
          className="relative flex gap-8 overflow-x-auto py-12 px-4 no-scrollbar z-10 snap-x snap-mandatory"
        >
          {assignmentsData.map((asn) => {
            const IconComponent = IconMap[asn.icon] || Mail;
            return (
              <motion.div
                key={asn.id}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedAsn(asn)}
                className="relative min-w-[280px] sm:min-w-[320px] snap-start cursor-pointer"
              >
                {/* Timeline milestone node bubble */}
                <div className="flex justify-center mb-10">
                  <div className={`w-8 h-8 rounded-full border-4 border-white flex justify-center items-center shadow-md relative z-10 transition-colors duration-300 ${
                    asn.status === "completed" 
                      ? "bg-emerald-400 shadow-emerald-200/50" 
                      : asn.status === "upcoming" 
                      ? "bg-brand-purple shadow-brand-purple/40 animate-pulse" 
                      : "bg-gray-200"
                  }`}>
                    {asn.status === "completed" && <CheckCircle size={10} className="text-white" />}
                    {asn.status === "upcoming" && <Clock size={10} className="text-white" />}
                    {asn.status === "locked" && <Lock size={10} className="text-brand-charcoal/40" />}
                  </div>
                </div>

                {/* Card body */}
                <div className={`glass-panel rounded-3xl p-6 border transition-all duration-300 ${
                  asn.status === "upcoming"
                    ? "border-brand-purple/60 shadow-[0_15px_30px_rgba(199,177,238,0.2)]"
                    : "border-white/50"
                }`}>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-purple">
                      A0{asn.id} • {asn.deadline}
                    </span>
                    <span className={`text-[9px] font-space font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                      asn.status === "completed"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                        : asn.status === "upcoming"
                        ? "bg-brand-purple/10 border-brand-purple/30 text-brand-purple"
                        : "bg-gray-50 border-gray-200 text-gray-400"
                    }`}>
                      {asn.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-space font-bold text-brand-charcoal mb-2 leading-tight">
                    {asn.title}
                  </h3>
                  
                  <p className="text-brand-charcoal/70 text-xs font-inter leading-relaxed line-clamp-3 mb-4">
                    {asn.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-brand-pink-primary/20 text-[10px] font-space font-bold uppercase tracking-wider text-brand-charcoal/50">
                    <span className="flex items-center gap-1.5">
                      <IconComponent size={12} className="text-brand-purple" />
                      Spec details
                    </span>
                    <ArrowRight size={12} className="text-brand-pink-secondary" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Assignment Modal Portal */}
      <AnimatePresence>
        {selectedAsn && (
          <AssignmentModal
            assignment={selectedAsn}
            onClose={() => setSelectedAsn(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
