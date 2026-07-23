"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import courseData from "@/data/course.json";
import { BookOpen, ExternalLink, X, Bookmark } from "lucide-react";

export default function Resources() {
  const { resources } = courseData;
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <section
      id="resources"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-pink-secondary/10 filter blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col mb-16 space-y-4 max-w-2xl text-left select-none">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-brand-purple">
          Curated Bookshelf
        </span>
        <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tight text-brand-charcoal">
          Library & References.
        </h2>
        <p className="text-brand-charcoal/70 font-inter text-base">
          Academic text, research journals, and comparative study portals curated by faculty to support Semester III writing labs.
        </p>
      </div>

      {/* Bookshelf Grid */}
      <div className="relative border-b-8 border-brand-charcoal/10 pb-8 mb-12 bg-white/5 backdrop-blur-[2px] p-8 rounded-3xl border border-white/30 shadow-inner">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 justify-center items-end">
          {resources.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* CSS 3D Book Container */}
              <div 
                className="relative w-28 h-40 sm:w-36 sm:h-52 shadow-[0_15px_30px_rgba(0,0,0,0.15)] group-hover:shadow-[0_25px_40px_rgba(199,177,238,0.3)] transition-all duration-300 rounded-r-md"
                style={{
                  perspective: "600px",
                }}
              >
                {/* Book cover with custom tilt */}
                <motion.div
                  whileHover={{ 
                    rotateY: -25, 
                    z: 15,
                    x: -5
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`w-full h-full rounded-r-md bg-gradient-to-br ${book.color} p-4 flex flex-col justify-between border-l-4 border-black/20 text-left`}
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <Bookmark size={16} className="text-brand-charcoal/40" />
                  
                  <div className="space-y-1">
                    <span className="text-[7px] font-space font-extrabold tracking-widest text-brand-charcoal/50 uppercase">
                      {book.category}
                    </span>
                    <h3 className="text-xs sm:text-sm font-space font-extrabold text-brand-charcoal leading-tight line-clamp-3">
                      {book.title}
                    </h3>
                  </div>

                  <span className="text-[8px] font-inter font-bold text-brand-charcoal/65 truncate">
                    {book.author}
                  </span>
                </motion.div>

                {/* 3D Pages edge projection */}
                <div className="absolute top-0 right-0 w-2 h-full bg-slate-100 rounded-r-sm origin-right transform rotateY(90deg) translateZ(-1px) border-y border-r border-slate-200 pointer-events-none" />
              </div>

              {/* Book shelf stand metadata label */}
              <div className="mt-4 text-center max-w-[150px]">
                <h4 className="text-xs font-space font-bold text-brand-charcoal truncate">
                  {book.title}
                </h4>
                <p className="text-[9px] font-inter text-brand-charcoal/50 uppercase tracking-wider mt-0.5">
                  {book.category}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Physical look shelf support ledge */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-b from-brand-charcoal/10 to-brand-charcoal/5 border-t border-brand-charcoal/15 rounded-b-xl" />
      </div>

      {/* Book details flip dialog popup */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="absolute inset-0 bg-brand-charcoal/20 backdrop-blur-md"
            />

            {/* Opened book visual panel */}
            <motion.div
              initial={{ scale: 0.9, rotateY: 90, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, opacity: 1 }}
              exit={{ scale: 0.9, rotateY: -90, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-full max-w-2xl bg-[#fffcfd] rounded-3xl border border-brand-pink-primary/45 shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row min-h-[350px]"
              style={{
                perspective: "1200px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Left Side: Mock Book Spine / Graphic Cover */}
              <div className={`md:w-2/5 bg-gradient-to-br ${selectedBook.color} p-8 flex flex-col justify-between items-start border-r border-black/10`}>
                <div className="w-10 h-10 rounded-2xl bg-white/50 border border-white flex justify-center items-center text-brand-charcoal">
                  <BookOpen size={16} />
                </div>

                <div className="space-y-2 text-left">
                  <span className="text-[9px] font-space font-extrabold tracking-widest text-brand-charcoal/50 uppercase">
                    {selectedBook.category}
                  </span>
                  <h3 className="text-xl font-space font-extrabold text-brand-charcoal leading-snug">
                    {selectedBook.title}
                  </h3>
                  <p className="text-xs font-inter text-brand-charcoal/70">
                    By {selectedBook.author}
                  </p>
                </div>

                <span className="text-[9px] font-space tracking-widest text-brand-charcoal/40 uppercase">
                  VIT HAS Library
                </span>
              </div>

              {/* Right Side: Opened Page Text Details */}
              <div className="md:w-3/5 p-8 flex flex-col justify-between text-left space-y-6">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedBook(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-brand-pink-primary/10 border border-brand-pink-primary/30 flex items-center justify-center text-brand-charcoal hover:bg-brand-pink-primary/30"
                >
                  <X size={14} />
                </button>

                <div className="space-y-4 pr-4">
                  <span className="text-[10px] font-space font-bold uppercase tracking-wider text-brand-purple">
                    Reference Description
                  </span>
                  <h4 className="text-lg font-space font-extrabold text-brand-charcoal leading-tight">
                    Resource Summary
                  </h4>
                  <p className="text-xs font-inter text-brand-charcoal/70 leading-relaxed">
                    {selectedBook.description}
                  </p>
                </div>

                {/* Resource Redirect Link */}
                <div className="pt-4 border-t border-brand-pink-primary/20 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-space tracking-wider text-brand-charcoal/40 uppercase">Distribution</span>
                    <span className="text-xs font-space font-bold text-brand-charcoal">Digital Access</span>
                  </div>
                  <a
                    href={selectedBook.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-charcoal text-white text-xs font-space font-semibold uppercase tracking-wider hover:bg-brand-charcoal/90 transition-all"
                  >
                    Open Resource
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
