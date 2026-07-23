"use client";

import { motion } from "framer-motion";
import courseData from "@/data/course.json";
import { BookOpen, CheckCircle, ArrowUpRight } from "lucide-react";

export default function About() {
  const { about } = courseData;

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    whileInView: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center"
    >
      {/* Background glow bloblet */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-brand-lavender opacity-10 filter blur-[150px] pointer-events-none" />

      {/* Heading block */}
      <div className="flex flex-col mb-16 space-y-4 max-w-2xl">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
          Course Briefing
        </span>
        <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal">
          Structuring Ideas for Impact.
        </h2>
        <p className="text-brand-charcoal/70 font-inter text-lg leading-relaxed">
          {about.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Definition Panel */}
        <motion.div
          variants={cardVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-5 glass-panel rounded-3xl p-8 border border-white/50 shadow-xl space-y-6 flex flex-col justify-between min-h-[350px]"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-pink-primary flex justify-center items-center text-brand-charcoal shadow-inner">
              <BookOpen size={20} />
            </div>
            <h3 className="text-2xl font-space font-bold text-brand-charcoal">
              {about.definition.heading}
            </h3>
            <p className="text-brand-charcoal/75 text-sm font-inter leading-relaxed">
              {about.definition.content}
            </p>
          </div>
          
          <div className="pt-4 border-t border-brand-pink-primary/30 flex items-center justify-between text-xs font-space font-semibold uppercase tracking-wider text-brand-charcoal/60">
            <span>Semester III Syllabus</span>
            <ArrowUpRight size={14} />
          </div>
        </motion.div>

        {/* Right Side: Why Engineers Need It (Grid of points) */}
        <div className="lg:col-span-7 space-y-6">
          <h4 className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50 mb-2">
            The Professional Case
          </h4>
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {about.whyEngineersNeedIt.points.map((point, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true, margin: "-100px" }}
                className="glass-panel rounded-3xl p-6 border border-white/40 shadow-md hover:scale-[1.02] transition-transform duration-300 flex flex-col justify-between space-y-4"
              >
                <span className="text-outline text-3xl font-space font-bold text-brand-charcoal/40">
                  0{index + 1}
                </span>
                <div>
                  <h5 className="font-space font-bold text-base text-brand-charcoal mb-2">
                    {point.title}
                  </h5>
                  <p className="text-brand-charcoal/70 text-xs font-inter leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Sector Usage Grid */}
      <div className="mt-20">
        <h4 className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50 mb-8 text-left">
          Core Focus Competencies
        </h4>
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {about.industryUsage.points.map((point, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group p-6 rounded-2xl glass-panel border border-brand-pink-primary/20 hover:border-brand-purple/50 shadow-sm transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-8 h-8 rounded-full bg-brand-lavender/40 flex justify-center items-center text-brand-purple shrink-0 group-hover:scale-110 transition-transform">
                <CheckCircle size={16} />
              </div>
              <div className="space-y-1">
                <h5 className="font-space font-bold text-sm text-brand-charcoal">
                  {point.area}
                </h5>
                <p className="text-brand-charcoal/75 text-xs font-inter leading-relaxed">
                  {point.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
