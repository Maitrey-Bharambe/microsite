"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Progress incrementer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600); // Wait for exit animation
          }, 800);
          return 100;
        }
        // Random increments for authentic loader feel
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  const titleWords = ["TECHNICAL", "&", "BUSINESS", "WRITING"];

  const containerVariants = {
    exit: {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    }
  };

  const letterContainer = {
    animate: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const wordVariants = {
    initial: { y: 40, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          variants={containerVariants}
          exit="exit"
          className="fixed inset-0 bg-[#fff9fc] z-[99999] flex flex-col justify-between p-12 select-none overflow-hidden"
          style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        >
          {/* Top metadata */}
          <div className="flex justify-between items-start text-xs tracking-[0.2em] text-brand-charcoal/60 uppercase font-space font-medium">
            <span>Vidyalankar Institute of Technology</span>
            <span>Semester III</span>
          </div>

          {/* Core Word Assembly */}
          <div className="flex flex-col items-center justify-center flex-1">
            <motion.div 
              variants={letterContainer}
              initial="initial"
              animate="animate"
              className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-center text-4xl sm:text-6xl md:text-7xl font-space font-extrabold tracking-tight text-brand-charcoal"
            >
              {titleWords.map((word, idx) => (
                <span key={idx} className="overflow-hidden inline-block py-2">
                  <motion.span
                    variants={wordVariants}
                    className="inline-block"
                  >
                    {word === "&" ? (
                      <span className="text-outline text-brand-purple">&</span>
                    ) : (
                      word
                    )}
                  </motion.span>
                </span>
              ))}
            </motion.div>
            
            {/* Subtle glow orb behind title */}
            <div className="absolute w-60 h-60 rounded-full bg-brand-pink-primary opacity-20 filter blur-[80px] -z-10 animate-pulse" />
          </div>

          {/* Loading status footer */}
          <div className="flex justify-between items-end border-t border-brand-pink-secondary/30 pt-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-space tracking-widest text-brand-charcoal/50 uppercase">Loading Experience</span>
              <div className="w-48 h-[2px] bg-brand-pink-secondary/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-brand-pink-secondary via-brand-purple to-brand-lavender"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="text-6xl md:text-8xl font-space font-bold text-outline text-brand-charcoal/30 select-none tabular-nums">
              {progress}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
