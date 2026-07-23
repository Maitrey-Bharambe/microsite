"use client";

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#fff9fc]">
      {/* 1. Dynamic Blur Blobs (Glassmorphic Colors - CSS GPU-driven) */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] md:w-[45vw] md:h-[45vw] bg-brand-pink-primary opacity-25 rounded-full filter blur-[80px] md:blur-[120px] animate-blob-morph" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] md:w-[50vw] md:h-[50vw] bg-brand-lavender opacity-25 rounded-full filter blur-[90px] md:blur-[140px] animate-blob-morph" style={{ animationDelay: '-4s' }} />
      <div className="absolute top-[30%] right-[-5%] w-[50vw] h-[50vw] md:w-[35vw] md:h-[35vw] bg-brand-purple opacity-15 rounded-full filter blur-[80px] md:blur-[120px] animate-blob-morph" style={{ animationDelay: '-8s' }} />
      <div className="absolute bottom-[25%] left-[-5%] w-[55vw] h-[55vw] md:w-[40vw] md:h-[40vw] bg-brand-pink-secondary opacity-20 rounded-full filter blur-[80px] md:blur-[130px] animate-blob-morph" style={{ animationDelay: '-12s' }} />

      {/* 2. Technical CSS Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(199, 177, 238, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(199, 177, 238, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* 3. Lightweight SVG Animated Circuit/Network Dots (Pure CSS Animations) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.25]" xmlns="http://www.w3.org/2000/svg">
        {/* Animated flow line 1 */}
        <path 
          d="M -100,200 L 300,200 L 500,400 L 900,400 L 1100,200 L 2000,200" 
          fill="none" 
          stroke="url(#lineGradient)" 
          strokeWidth="1.5"
          strokeDasharray="10 15"
          className="animate-flow-line"
        />
        {/* Animated flow line 2 */}
        <path 
          d="M 200,-50 L 200,300 L 400,500 L 400,900 L 600,1100 L 600,2000" 
          fill="none" 
          stroke="url(#lineGradient)" 
          strokeWidth="1.5"
          strokeDasharray="8 12"
          className="animate-flow-line"
          style={{ animationDelay: "-3s", animationDuration: "25s" }}
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#cbb6ee" />
            <stop offset="50%" stopColor="#f7c2df" />
            <stop offset="100%" stopColor="#e7d2fb" />
          </linearGradient>
        </defs>

        {/* Pulsing connection junctions */}
        <circle cx="300" cy="200" r="4" fill="#cbb6ee" className="animate-ping origin-center" style={{ animationDuration: '3s' }} />
        <circle cx="500" cy="400" r="3" fill="#f7c2df" />
        <circle cx="900" cy="400" r="4" fill="#e7d2fb" className="animate-ping origin-center" style={{ animationDuration: '4s' }} />
        <circle cx="1100" cy="200" r="3" fill="#cbb6ee" />
      </svg>

      {/* 4. Film Grain Noise Overlay (No JS, GPU blended) */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
