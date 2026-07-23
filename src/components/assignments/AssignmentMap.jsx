"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import assignmentsData from "@/data/assignments.json";
import { 
  Mail, AlertCircle, HelpCircle, FileText, Compass, 
  Eye, Cpu, Briefcase, Users, Clipboard, GraduationCap, 
  Lock, CheckCircle, Clock, Download, UploadCloud, File, ArrowRight, RotateCw
} from "lucide-react";
import confetti from "canvas-confetti";

const IconMap = {
  Mail, AlertCircle, HelpCircle, FileText, Compass, 
  Eye, Cpu, Briefcase, Users, Clipboard, GraduationCap
};

export default function AssignmentMap() {
  const [activeIdx, setActiveIdx] = useState(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Drag physics tracking
  const dragStartRef = useRef(0);
  const isDraggingRef = useRef(false);

  const angleStep = 360 / assignmentsData.length; // 32.727 degrees per segment

  // Auto rotate when idle
  useEffect(() => {
    if (activeIdx !== null || isHovered) return;
    
    const interval = setInterval(() => {
      setRotationAngle(prev => (prev - 0.2) % 360);
    }, 40);

    return () => clearInterval(interval);
  }, [activeIdx, isHovered]);

  const selectAssignment = (index) => {
    setActiveIdx(index);
    setUploadedFile(null); // Reset file state for new selection
    const targetAngle = index * angleStep;
    
    // Shortest path rotation logic to align the chosen segment to 0 degrees (3 o'clock)
    let diff = (-targetAngle - rotationAngle) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    
    setRotationAngle(prev => prev + diff);
  };

  // Drag to spin wheel handlers
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    dragStartRef.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const diff = e.clientX - dragStartRef.current;
    setRotationAngle(prev => (prev + diff * 0.15) % 360);
    dragStartRef.current = e.clientX;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Drag and drop mock file handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateUpload(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0].name);
    }
  };

  const simulateUpload = (fileName) => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadedFile(fileName);
      
      // Trigger success confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#ffd6e7", "#e7d2fb", "#cbb6ee", "#f7c2df"]
      });
    }, 1500);
  };

  const activeAsn = activeIdx !== null ? assignmentsData[activeIdx] : null;

  return (
    <section
      id="assignments"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center overflow-hidden"
    >
      {/* Background blobs in constraints */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] rounded-full bg-brand-pink-primary opacity-20 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-lavender opacity-15 filter blur-[100px] pointer-events-none" />

      {/* Header Info */}
      <div className="text-center z-10 max-w-xl mx-auto mb-16 select-none">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
          Interactive Curriculum
        </span>
        <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal mt-2 mb-4">
          2D Spinning Curriculum.
        </h2>
        <p className="text-brand-charcoal/70 text-xs md:text-sm font-inter">
          Click any segment on the spinning wheel to lock it into place and expand the complete assignment details div inline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Column: Spinning Wheel */}
        <div 
          className="lg:col-span-6 flex flex-col items-center justify-center relative select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            handleMouseUp();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Wheel Frame Container */}
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full bg-white/25 border border-brand-pink-primary/45 shadow-2xl p-4 flex items-center justify-center cursor-grab active:cursor-grabbing">
            {/* SVG Wheel Dividers Backplate */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-700 ease-out"
              style={{ transform: `rotate(${rotationAngle}deg)` }}
            >
              {assignmentsData.map((_, i) => {
                const rad = ((i * angleStep - 90) * Math.PI) / 180;
                const x2 = 50 + Math.cos(rad) * 50;
                const y2 = 50 + Math.sin(rad) * 50;
                return (
                  <line
                    key={i}
                    x1="50%"
                    y1="50%"
                    x2={`${x2}%`}
                    y2={`${y2}%`}
                    stroke="rgba(199, 177, 238, 0.25)"
                    strokeWidth="1.5"
                  />
                );
              })}
              <circle cx="50%" cy="50%" r="48%" fill="none" stroke="rgba(199, 177, 238, 0.15)" strokeWidth="1.5" />
            </svg>

            {/* Rotating Disc */}
            <div 
              className="relative w-full h-full rounded-full transition-transform duration-700 ease-out flex items-center justify-center"
              style={{ transform: `rotate(${rotationAngle}deg)` }}
            >
              {assignmentsData.map((asn, i) => {
                const angle = i * angleStep;
                const isActive = activeIdx === i;
                const IconComponent = IconMap[asn.icon] || Mail;

                return (
                  <button
                    key={asn.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectAssignment(i);
                    }}
                    className={`absolute flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border transition-all duration-300 ${
                      isActive 
                        ? "bg-brand-purple text-brand-charcoal border-white shadow-[0_0_20px_rgba(199,177,238,0.7)] scale-110" 
                        : "bg-white/80 border-brand-pink-primary/40 text-brand-charcoal/80 hover:bg-brand-pink-primary/20"
                    }`}
                    style={{
                      transform: `rotate(${angle}deg) translate(110px) rotate(-${angle + rotationAngle}deg)`,
                      willChange: "transform",
                      // Adjust translate radius for mobile responsive sizing
                      left: "calc(50% - 20px)",
                      top: "calc(50% - 20px)",
                    }}
                  >
                    <IconComponent size={16} />
                  </button>
                );
              })}
            </div>

            {/* Center Core Display */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-brand-pink-primary via-brand-lavender to-brand-purple shadow-md border border-white/60 flex flex-col justify-center items-center text-center p-2">
                <RotateCw size={14} className="text-brand-charcoal/40 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="font-space font-extrabold text-[9px] uppercase tracking-wider text-brand-charcoal mt-1">TBW DISC</span>
              </div>
            </div>

            {/* Active Position Indicator Pointer (Aligned at 3 o'clock / Right side) */}
            <div className="absolute right-[-14px] top-1/2 -translate-y-1/2 z-30 flex items-center gap-1 bg-brand-charcoal text-white text-[9px] font-space font-bold px-2.5 py-1 rounded-full border border-white/40 shadow-lg">
              <span>ACTIVE</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand-pink-secondary animate-ping" />
            </div>
          </div>

          {/* Quick Spin Action Buttons */}
          <div className="flex gap-2 mt-6">
            {assignmentsData.slice(0, 6).map((_, i) => (
              <button
                key={i}
                onClick={() => selectAssignment(i)}
                className={`w-6 h-6 rounded-full text-[9px] font-space font-bold border flex items-center justify-center transition-all ${
                  activeIdx === i 
                    ? "bg-brand-charcoal text-white border-brand-charcoal" 
                    : "bg-white/40 border-brand-pink-primary/30 text-brand-charcoal hover:bg-brand-pink-primary/20"
                }`}
              >
                A0{i + 1}
              </button>
            ))}
            <button 
              onClick={() => selectAssignment(Math.floor(Math.random() * 11))} 
              className="px-3 h-6 rounded-full text-[9px] font-space font-bold bg-brand-purple/20 text-brand-purple border border-brand-purple/40 hover:bg-brand-purple/30"
            >
              Random
            </button>
          </div>
        </div>

        {/* Right Column: Expanding Glass Details Panel ("Entire DIV") */}
        <div className="lg:col-span-6 text-left">
          <AnimatePresence mode="wait">
            {activeAsn ? (
              <motion.div
                key={activeAsn.id}
                initial={{ opacity: 0, scale: 0.96, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="glass-panel rounded-[2rem] p-6 sm:p-8 border border-white/50 shadow-xl space-y-6"
              >
                {/* Title & Badge */}
                <div className="flex justify-between items-start border-b border-brand-pink-primary/20 pb-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-space font-extrabold uppercase tracking-widest text-brand-purple">
                      Assignment Spec A0{activeAsn.id} • {activeAsn.module}
                    </span>
                    <h3 className="text-2xl font-space font-extrabold text-brand-charcoal leading-tight">
                      {activeAsn.title}
                    </h3>
                  </div>
                  <span className={`text-[9px] font-space font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                    activeAsn.status === "completed" 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-600" 
                      : "bg-brand-purple/10 border-brand-purple/30 text-brand-purple"
                  }`}>
                    {activeAsn.status}
                  </span>
                </div>

                {/* Objective */}
                <div className="space-y-1">
                  <span className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/50">Objective</span>
                  <p className="text-xs font-inter text-brand-charcoal/80 leading-relaxed bg-white/40 p-4 rounded-xl border border-white/20">
                    {activeAsn.objective}
                  </p>
                </div>

                {/* Instructions */}
                <div className="space-y-1">
                  <span className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/50">Task Instructions</span>
                  <p className="text-xs font-inter text-brand-charcoal/70 leading-relaxed bg-white/10 p-4 rounded-xl border border-white/10">
                    {activeAsn.instructions}
                  </p>
                </div>

                {/* Download links */}
                <div className="space-y-2">
                  <span className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/50">Reference Files</span>
                  <div className="flex flex-wrap gap-2">
                    {activeAsn.resources.map((file, idx) => (
                      <a
                        key={idx}
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/60 border border-brand-pink-primary/30 text-[10px] font-space font-medium text-brand-charcoal hover:bg-brand-pink-primary/20 transition-all"
                      >
                        <Download size={11} className="text-brand-purple" />
                        {file}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Mock Upload Area */}
                <div className="space-y-2">
                  <span className="text-[10px] font-space font-bold uppercase tracking-widest text-brand-charcoal/50">Upload Portal</span>
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all ${
                      dragActive ? "border-brand-purple bg-brand-pink-primary/10" : "border-brand-pink-primary/20 bg-white/10"
                    }`}
                  >
                    <input
                      type="file"
                      id="wheel-file-input"
                      className="hidden"
                      onChange={handleFileChange}
                      disabled={isUploading}
                    />

                    {isUploading ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-6 h-6 border-2 border-brand-purple border-t-transparent rounded-full animate-spin" />
                        <span className="text-[10px] font-space font-bold text-brand-charcoal/60 uppercase tracking-widest">Uploading files...</span>
                      </div>
                    ) : uploadedFile ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                          <File size={16} />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-[10px] font-space font-bold text-brand-charcoal truncate max-w-[180px]">{uploadedFile}</p>
                          <p className="text-[9px] text-emerald-600 font-bold">Successfully Submitted</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <UploadCloud size={24} className="text-brand-purple/70 mb-2" />
                        <p className="text-[10px] font-inter text-brand-charcoal/70">
                          Drag & drop submission, or{" "}
                          <label htmlFor="wheel-file-input" className="font-bold text-brand-purple underline cursor-pointer">browse</label>
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-[300px] flex flex-col items-center justify-center text-center p-6 border border-dashed border-brand-pink-primary/30 rounded-3xl bg-white/10 backdrop-blur-sm">
                <ArrowRight size={28} className="text-brand-purple/60 animate-bounce mb-3" />
                <h4 className="font-space font-extrabold text-brand-charcoal text-lg mb-1">Spin to Select.</h4>
                <p className="text-xs font-inter text-brand-charcoal/60 max-w-xs leading-relaxed">
                  Click on any segment button on the curriculum wheel on the left to lock it in and open the details panel.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
