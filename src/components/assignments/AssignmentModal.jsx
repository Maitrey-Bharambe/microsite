"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  X, File, Download, UploadCloud, AlertCircle, 
  CheckCircle, ArrowRight, BookOpen, GraduationCap 
} from "lucide-react";
import confetti from "canvas-confetti";

export default function AssignmentModal({ assignment, onClose }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const simulateUpload = (fileName) => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadedFile(fileName);
      
      // Trigger success confetti for that premium feel!
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#ffd6e7", "#e7d2fb", "#cbb6ee", "#f7c2df"]
      });
    }, 1800);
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

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-hidden">
      {/* Backdrop blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-charcoal/15 backdrop-blur-md"
      />

      {/* Modal glass panel */}
      <motion.div
        initial={{ scale: 0.95, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 30, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto glass-panel-dark rounded-[2rem] border border-white/60 shadow-2xl p-6 sm:p-10 z-10 flex flex-col no-scrollbar"
      >
        {/* Header bar */}
        <div className="flex justify-between items-start border-b border-white/30 pb-6 mb-6">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2 text-xs font-space font-bold uppercase tracking-wider text-brand-purple">
              <span>Assignment Spec A0{assignment.id}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
              <span>{assignment.module}</span>
            </div>
            <h3 className="text-3xl font-space font-extrabold text-brand-charcoal">
              {assignment.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/60 border border-brand-pink-primary/40 flex justify-center items-center text-brand-charcoal hover:bg-brand-pink-primary/20 hover:scale-105 active:scale-95 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal content body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
          {/* Left Column: Details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Objective */}
            <div className="space-y-2">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50 flex items-center gap-1.5">
                <GraduationCap size={14} className="text-brand-purple" />
                Assignment Objective
              </span>
              <p className="text-sm font-inter text-brand-charcoal/80 leading-relaxed bg-white/40 p-4 rounded-2xl border border-white/30">
                {assignment.objective}
              </p>
            </div>

            {/* Learning Outcomes */}
            <div className="space-y-2">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50 flex items-center gap-1.5">
                <BookOpen size={14} className="text-brand-pink-secondary" />
                Learning Outcome
              </span>
              <p className="text-xs font-inter text-brand-charcoal/70 leading-relaxed bg-white/40 p-4 rounded-2xl border border-white/30">
                {assignment.learningOutcome}
              </p>
            </div>

            {/* Instructions */}
            <div className="space-y-2">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50">
                Task Instructions
              </span>
              <div className="text-xs font-inter text-brand-charcoal/75 leading-relaxed bg-white/20 p-5 rounded-2xl border border-brand-pink-primary/10 space-y-2">
                <p className="font-medium text-brand-charcoal">Instructions detail:</p>
                <p>{assignment.instructions}</p>
              </div>
            </div>

            {/* Reference Materials */}
            <div className="space-y-2">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50">
                Downloads & Reference Materials
              </span>
              <div className="flex flex-wrap gap-3">
                {assignment.resources.map((res, idx) => (
                  <a
                    key={idx}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/50 border border-brand-pink-primary/30 hover:border-brand-purple/50 text-xs font-space font-medium text-brand-charcoal shadow-sm transition-all"
                  >
                    <Download size={13} className="text-brand-purple" />
                    {res}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Submission Area & Notes */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Submission State Banner */}
            <div className="glass-panel rounded-2xl p-4 border border-white/60 shadow-inner flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-brand-charcoal/50">
                  Status Portal
                </span>
                <p className="text-sm font-space font-extrabold text-brand-charcoal">
                  {assignment.status === "completed" 
                    ? "Completed & Submitted" 
                    : assignment.status === "upcoming" 
                    ? "Open for Submission" 
                    : "Locked by Curriculum"}
                </p>
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                assignment.status === "completed" 
                  ? "bg-emerald-100 text-emerald-600" 
                  : "bg-amber-100 text-amber-600"
              }`}>
                {assignment.status === "completed" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
              </div>
            </div>

            {/* Upload Area */}
            {assignment.status !== "locked" && (
              <div className="space-y-2">
                <span className="text-xs font-space font-bold uppercase tracking-widest text-brand-charcoal/50">
                  Upload Portal
                </span>
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all ${
                    dragActive
                      ? "border-brand-purple bg-brand-pink-primary/10"
                      : "border-brand-pink-primary/30 bg-white/20"
                  }`}
                >
                  <input
                    type="file"
                    id="assignment-file-input"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={isUploading}
                  />

                  {isUploading ? (
                    <div className="py-6 flex flex-col items-center gap-3">
                      <div className="w-10 h-10 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" />
                      <span className="text-xs font-space font-bold tracking-wider text-brand-charcoal/60 uppercase">
                        Uploading spec files...
                      </span>
                    </div>
                  ) : uploadedFile ? (
                    <div className="py-4 flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex justify-center items-center">
                        <File size={20} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-space font-bold text-brand-charcoal truncate max-w-[200px]">
                          {uploadedFile}
                        </p>
                        <p className="text-[10px] text-emerald-600 font-medium">
                          Uploaded Successfully
                        </p>
                      </div>
                      <label
                        htmlFor="assignment-file-input"
                        className="text-[10px] font-space font-bold text-brand-purple uppercase tracking-wider underline cursor-pointer"
                      >
                        Replace file
                      </label>
                    </div>
                  ) : (
                    <>
                      <UploadCloud size={32} className="text-brand-purple/70 mb-3" />
                      <p className="text-xs font-inter text-brand-charcoal/70 mb-1">
                        Drag & drop files here, or{" "}
                        <label
                          htmlFor="assignment-file-input"
                          className="font-semibold text-brand-purple underline cursor-pointer"
                        >
                          browse
                        </label>
                      </p>
                      <p className="text-[9px] text-brand-charcoal/40 uppercase font-space tracking-wider">
                        PDF, DOCX, or ZIP up to 10MB
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Faculty remarks block */}
            <div className="bg-brand-purple/10 border border-brand-purple/20 p-4 rounded-2xl space-y-2">
              <span className="text-[10px] font-space font-extrabold uppercase tracking-widest text-brand-purple">
                Faculty Remarks
              </span>
              <p className="text-xs font-inter text-brand-charcoal/80 leading-relaxed italic">
                &ldquo;Remember to adhere to block layout guidelines. Keep technical summaries focused strictly on feasibility ROI metrics. Late submits attract penalty checks.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
