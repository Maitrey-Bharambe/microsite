"use client";

import { motion } from "framer-motion";
import { Play, ArrowDown, ChevronRight, GraduationCap } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    initial: { y: 30, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] },
    },
  };

  const handleScrollClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-16 overflow-hidden max-w-7xl mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Typography */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="lg:col-span-7 flex flex-col text-left space-y-8 z-10"
        >
          {/* Institute Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full glass-panel border border-brand-pink-primary/40 text-xs font-space font-semibold uppercase tracking-wider text-brand-charcoal/80"
          >
            <GraduationCap size={14} className="text-brand-purple" />
            Vidyalankar Institute of Technology
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl xl:text-8xl font-space font-extrabold tracking-tight text-brand-charcoal leading-[0.95]"
          >
            Technical <span className="text-outline text-brand-charcoal">&</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-pink-secondary to-brand-lavender">
              Business
            </span>
            <br />
            Writing.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-brand-charcoal/70 font-inter max-w-xl font-medium leading-relaxed"
          >
            Master the language of technology, high-impact communication, 
            precise documentation, and professional corporate excellence.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollClick("about")}
              className="group px-8 py-4 rounded-full bg-brand-charcoal text-white hover:bg-brand-charcoal/90 font-space font-bold uppercase tracking-wider text-sm flex items-center gap-2 shadow-lg hover:shadow-brand-charcoal/20 transition-all duration-300 active:scale-95"
            >
              Explore Course
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollClick("assignments")}
              className="px-8 py-4 rounded-full glass-panel border border-brand-pink-primary/50 text-brand-charcoal hover:bg-brand-pink-primary/20 font-space font-bold uppercase tracking-wider text-sm shadow-md transition-all duration-300 active:scale-95"
            >
              View Assignments
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side: Keynote Video Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="lg:col-span-5 relative w-full aspect-[4/3] rounded-3xl overflow-hidden glass-panel p-2 shadow-2xl group border border-white/50"
        >
          {/* Keynote Style Inner Window */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-brand-charcoal/5 flex flex-col justify-between p-6">
            {/* Window Dots */}
            <div className="flex gap-1.5 self-start">
              <span className="w-3 h-3 rounded-full bg-red-400/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <span className="w-3 h-3 rounded-full bg-green-400/80" />
            </div>

            {/* Glowing Center Graphic (Visualizer style) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 pointer-events-none">
              <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-brand-pink-primary to-brand-purple opacity-30 filter blur-3xl animate-pulse" />
              
              {/* Simulated Code Panel */}
              <div className="w-full max-w-xs font-mono text-[9px] text-brand-charcoal/40 bg-white/40 backdrop-blur-sm p-4 rounded-xl border border-white/40 shadow-inner space-y-1.5">
                <div className="flex justify-between border-b border-brand-charcoal/10 pb-1 mb-2 font-space">
                  <span>vit_syllabus.md</span>
                  <span className="text-brand-purple">TBW_SYS</span>
                </div>
                <p className="text-brand-purple font-semibold">&gt; INITIALIZING MODULE_01</p>
                <p>&gt; OBJECTIVE: CLEAR FORMAL CORRESPONDENCE</p>
                <p>&gt; STATUS: 11 GALAXY NODES ONLINE</p>
                <p className="text-emerald-600/70">&gt; LATEST COMPLETED: LETTER_OF_ENQUIRY</p>
              </div>
            </div>

            {/* Play Button Trigger */}
            <div className="flex justify-center items-center flex-1 z-10">
              <motion.button
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleScrollClick("assignments")}
                className="w-16 h-16 rounded-full bg-white/85 backdrop-blur-sm border border-brand-pink-primary flex justify-center items-center text-brand-charcoal shadow-lg hover:shadow-brand-pink-secondary/40 transition-all duration-300"
              >
                <Play size={22} fill="currentColor" className="ml-1 text-brand-charcoal" />
              </motion.button>
            </div>

            {/* Simulated Video Metadata */}
            <div className="flex justify-between items-center text-[10px] text-brand-charcoal/60 font-space font-medium z-10 bg-white/35 p-2 rounded-lg backdrop-blur-sm border border-white/30">
              <span>Prof. Introduction Video</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink-secondary animate-ping" />
                Preview Mode
              </span>
            </div>

            {/* Mirror reflection effect */}
            <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 pointer-events-none mix-blend-overlay" />
          </div>
        </motion.div>
      </div>

      {/* Floating Animated Scroll Down Arrow */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        onClick={() => handleScrollClick("about")}
        className="absolute bottom-6 flex flex-col items-center gap-1 cursor-pointer select-none text-brand-charcoal/50 hover:text-brand-purple transition-colors font-space text-[10px] tracking-widest font-semibold uppercase"
      >
        <span>Scroll to Explore</span>
        <ArrowDown size={14} />
      </motion.div>
    </section>
  );
}
