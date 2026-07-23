"use client";

import { motion } from "framer-motion";
import courseData from "@/data/course.json";
import { useState } from "react";
import { Sparkles, Calendar, BookOpen } from "lucide-react";

export default function CourseJourney() {
  const { modules } = courseData;
  const [activeModule, setActiveModule] = useState(null);

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const lineVariants = {
    initial: { scaleY: 0 },
    whileInView: {
      scaleY: 1,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const nodeVariants = {
    initial: { opacity: 0, x: -30 },
    whileInView: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="journey"
      className="relative min-h-screen py-24 px-6 max-w-5xl mx-auto flex flex-col justify-center"
    >
      {/* Background Blobs */}
      <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] rounded-full bg-brand-pink-primary opacity-10 filter blur-[120px] pointer-events-none" />

      {/* Heading Block */}
      <div className="flex flex-col mb-20 space-y-4 max-w-2xl text-left">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
          Course Roadmap
        </span>
        <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal">
          Six Milestones to Mastery.
        </h2>
        <p className="text-brand-charcoal/70 font-inter text-lg">
          Instead of typical chapters, explore the course as a guided journey of skills, culminating in graduate prep.
        </p>
      </div>

      {/* Journey Timeline Wrapper */}
      <div className="relative pl-8 sm:pl-16">
        {/* Animated Connecting Pulse Line */}
        <motion.div
          variants={lineVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-100px" }}
          style={{ originY: 0 }}
          className="absolute left-2.5 sm:left-6 top-4 bottom-4 w-[3px] bg-gradient-to-b from-brand-purple via-brand-pink-secondary to-brand-lavender rounded-full shadow-[0_0_8px_rgba(199,177,238,0.6)]"
        />

        {/* Nodes Grid */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {modules.map((mod, index) => {
            const isHovered = activeModule === mod.number;
            return (
              <motion.div
                key={mod.number}
                variants={nodeVariants}
                className="relative flex items-start"
                onMouseEnter={() => setActiveModule(mod.number)}
                onMouseLeave={() => setActiveModule(null)}
              >
                {/* Floating Milestone Glow Node */}
                <div className="absolute -left-8 sm:-left-[43px] top-1.5 z-10 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.4 : 1,
                      backgroundColor: isHovered ? "#ffd6e7" : "#cbb6ee",
                      borderColor: isHovered ? "#f7c2df" : "#ffffff",
                    }}
                    className="w-5 h-5 rounded-full border-2 border-white shadow-[0_0_12px_rgba(199,177,238,0.5)] flex items-center justify-center cursor-pointer transition-colors duration-300"
                  >
                    <motion.div 
                      animate={{ scale: isHovered ? 1.2 : 0.8 }}
                      className="w-1.5 h-1.5 rounded-full bg-brand-charcoal" 
                    />
                  </motion.div>
                </div>

                {/* Milestone Expanded Box */}
                <div className="w-full">
                  <motion.div
                    animate={{
                      y: isHovered ? -5 : 0,
                      boxShadow: isHovered
                        ? "0 20px 40px rgba(247, 194, 223, 0.25)"
                        : "0 4px 20px rgba(247, 194, 223, 0.08)",
                      borderColor: isHovered ? "rgba(199, 177, 238, 0.6)" : "rgba(255, 255, 255, 0.5)",
                    }}
                    className="glass-panel rounded-3xl p-6 sm:p-8 border transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center"
                  >
                    {/* Module Counter ID */}
                    <div className="flex flex-col items-start gap-1 shrink-0">
                      <span className="text-[10px] font-space font-extrabold text-brand-purple tracking-widest uppercase">
                        Module 0{mod.number}
                      </span>
                      <span className="text-4xl sm:text-5xl font-space font-black text-outline text-brand-charcoal/30 select-none">
                        0{mod.number}
                      </span>
                    </div>

                    {/* Core Content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xl sm:text-2xl font-space font-extrabold text-brand-charcoal">
                          {mod.title}
                        </h4>
                        {isHovered && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-brand-pink-secondary"
                          >
                            <Sparkles size={16} />
                          </motion.span>
                        )}
                      </div>
                      
                      <p className="text-brand-charcoal/70 text-sm font-inter leading-relaxed">
                        {mod.description}
                      </p>

                      {/* Expanded Focus Metrics */}
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: isHovered ? "auto" : 0,
                          opacity: isHovered ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden pt-2"
                      >
                        <div className="flex items-start gap-2 bg-brand-pink-primary/20 p-3 rounded-xl border border-brand-pink-primary/30 text-xs font-inter text-brand-charcoal/80">
                          <BookOpen size={14} className="mt-0.5 text-brand-purple shrink-0" />
                          <div>
                            <span className="font-semibold text-brand-charcoal font-space">Focus Areas:</span>{" "}
                            {mod.focus}
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Deadline metadata */}
                    <div className="self-end md:self-center shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 border border-brand-pink-primary/25 text-[10px] font-space font-bold uppercase tracking-wider text-brand-charcoal/70 shadow-sm">
                      <Calendar size={12} className="text-brand-pink-secondary" />
                      Milestone {mod.number}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
