"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Send, CheckCircle, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const formRef = useRef(null);
  const buttonRef = useRef(null);
  const [formState, setFormState] = useState({ name: "", email: "", type: "syllabus", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Magnetic Button Spring Math
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 15, stiffness: 150, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < 75) {
      // Pull button towards cursor
      x.set(distanceX * 0.4);
      y.set(distanceY * 0.4);
    } else {
      // Return to original position
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitted(true);
    // Celebrate successful query
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.8 },
      colors: ["#ffd6e7", "#e7d2fb", "#cbb6ee"]
    });

    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: "", email: "", type: "syllabus", message: "" });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 px-6 max-w-4xl mx-auto flex flex-col justify-center"
    >
      {/* Background glow orb */}
      <div className="absolute bottom-10 left-10 w-[35vw] h-[35vw] rounded-full bg-brand-lavender opacity-10 filter blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col mb-16 space-y-4 max-w-2xl text-left select-none">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
          Student Queries
        </span>
        <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal">
          Get in Touch.
        </h2>
        <p className="text-brand-charcoal/70 font-inter text-base">
          Have queries regarding assignment objectives, submission overrides, or syllabus outcomes? Drop a ticket below.
        </p>
      </div>

      <div className="glass-panel rounded-[2.5rem] p-8 md:p-10 border border-white/60 shadow-xl">
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-16 flex flex-col items-center justify-center text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-md animate-bounce">
              <CheckCircle size={32} />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-space font-extrabold text-brand-charcoal">
                Query Received!
              </h3>
              <p className="text-sm font-inter text-brand-charcoal/70 max-w-xs leading-relaxed">
                Your consultation ticket has been logged. Dr. Ashish Sharma will follow up during office hours.
              </p>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} ref={formRef} className="space-y-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name field */}
              <div className="space-y-2">
                <label className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/60 ml-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="e.g. Priyanshu Mehta"
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-white/40 border border-brand-pink-primary/30 hover:border-brand-purple/40 focus:border-brand-purple/70 text-sm text-brand-charcoal placeholder-brand-charcoal/30 outline-none transition-all"
                />
              </div>

              {/* Email field */}
              <div className="space-y-2">
                <label className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/60 ml-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="e.g. pmehta@student.vit.edu.in"
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-white/40 border border-brand-pink-primary/30 hover:border-brand-purple/40 focus:border-brand-purple/70 text-sm text-brand-charcoal placeholder-brand-charcoal/30 outline-none transition-all"
                />
              </div>
            </div>

            {/* Query Type Dropdown */}
            <div className="space-y-2">
              <label className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/60 ml-2">
                Topic Category
              </label>
              <select
                name="type"
                value={formState.type}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-2xl bg-white/40 border border-brand-pink-primary/30 hover:border-brand-purple/40 focus:border-brand-purple/70 text-sm text-brand-charcoal outline-none transition-all cursor-pointer"
              >
                <option value="syllabus">Syllabus consultation</option>
                <option value="assignment">Assignment specification</option>
                <option value="timeline">Deadline extension request</option>
                <option value="resources">Resource download error</option>
                <option value="other">General discussion</option>
              </select>
            </div>

            {/* Message field */}
            <div className="space-y-2">
              <label className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/60 ml-2">
                Query description
              </label>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Detail your question or request..."
                rows={4}
                required
                className="w-full px-5 py-4 rounded-2xl bg-white/40 border border-brand-pink-primary/30 hover:border-brand-purple/40 focus:border-brand-purple/70 text-sm text-brand-charcoal placeholder-brand-charcoal/30 outline-none transition-all resize-none"
              />
            </div>

            {/* Magnetic Send Button */}
            <div className="flex justify-end pt-4">
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative inline-block"
              >
                <motion.button
                  ref={buttonRef}
                  type="submit"
                  style={{ x: springX, y: springY }}
                  className="px-8 py-4 rounded-full bg-brand-charcoal text-white font-space font-bold uppercase tracking-wider text-xs flex items-center gap-2 shadow-lg transition-shadow duration-300 hover:shadow-brand-charcoal/20 active:scale-95"
                >
                  Submit Query
                  <Send size={12} />
                </motion.button>
              </motion.div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
