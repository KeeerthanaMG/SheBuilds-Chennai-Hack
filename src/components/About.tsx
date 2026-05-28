import React, { useState } from 'react';
import { Building2, Award, ArrowRight } from 'lucide-react';

interface AboutProps {
  onRegisterClick: () => void;
}

// 3D CSS rotating orb visual for the community
const Community3DVisual = () => (
  <div className="relative w-28 h-28 mx-auto mb-6 flex items-center justify-center filter drop-shadow-[0_0_20px_rgba(141,8,190,0.5)]">
    <div className="absolute inset-0 rounded-full border-2 border-brand-pink/30 animate-pulse" />
    <div className="absolute inset-2 rounded-full border border-dashed border-brand-pink/60 animate-[spin_12s_linear_infinite]" />
    <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-pink/25 to-purple-950/40 border border-brand-pink/40 animate-[bounce_4s_ease-in-out_infinite]" />
    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-brand-pink to-[#b21eff] flex items-center justify-center border border-white/20 shadow-lg relative z-10">
      <span className="text-xs font-black text-white">SBC</span>
    </div>
  </div>
);

// 3D floating glass prism visual for the Vision
const Vision3DVisual = () => (
  <div className="relative w-28 h-28 mx-auto mb-6 flex items-center justify-center filter drop-shadow-[0_0_20px_rgba(255,40,160,0.4)]">
    <div className="absolute inset-0 bg-gradient-to-b from-brand-pink/20 to-pink-500/10 rounded-3xl rotate-45 border border-brand-pink/40 animate-[spin_16s_linear_infinite]" />
    <div className="absolute inset-3 bg-gradient-to-t from-purple-900/30 to-pink-600/10 rounded-2xl -rotate-12 border border-purple-500/30 animate-pulse" />
    <div className="h-10 w-10 bg-white/10 rounded-xl backdrop-blur-md border border-white/25 flex items-center justify-center relative z-10 transform hover:scale-110 transition-transform duration-300">
      <div className="h-3.5 w-3.5 rounded-full bg-brand-pink animate-ping" />
    </div>
  </div>
);

// Connecting Tri-Node Crossover Synergy Matrix
const SynergyMatrix = () => (
  <div className="relative bg-gradient-to-br from-brand-pink/15 via-black to-black border-2 border-brand-pink/20 rounded-3xl p-8 md:p-10 hover:border-brand-pink/40 transition-all duration-300 overflow-hidden neon-glow-pink">
    {/* Cyber grid overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40 pointer-events-none" />
    
    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
      <div className="flex-1 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-pink/20 border border-brand-pink/40 text-[10px] text-white uppercase font-bold tracking-widest">
          ⚡ Core Event Partners
        </div>
        <h4 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-none uppercase">
          Synergy <span className="text-brand-pink">alliance</span>
        </h4>
        <p className="text-white/70 text-sm leading-relaxed max-w-xl">
          The primary technical confluence orchestrating <strong>Code & Challenge 3.0</strong>. A joint collaboration combining national network scope, institutional labs infrastructure, and elite club development assistance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#8d08be]" />
            <span className="text-xs text-white/80 font-bold">SheBuilds - Ecosystem</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#cf00a0]" />
            <span className="text-xs text-white/80 font-bold">REC - Host & Labs</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#fa36f5]" />
            <span className="text-xs text-white/80 font-bold">Intellexa - Tech Club</span>
          </div>
        </div>
      </div>

      {/* Connection Layout Map diagram */}
      <div className="relative w-full sm:w-[320px] h-[240px] flex items-center justify-center shrink-0">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'drop-shadow(0 0 6px #8d08be)' }}>
          <line x1="50%" y1="22%" x2="22%" y2="78%" stroke="rgba(141,8,190,0.4)" strokeWidth="2" strokeDasharray="4,4" />
          <line x1="50%" y1="22%" x2="78%" y2="78%" stroke="rgba(141,8,190,0.4)" strokeWidth="2" strokeDasharray="4,4" />
          <line x1="22%" y1="78%" x2="78%" y2="78%" stroke="rgba(141,8,190,0.4)" strokeWidth="2" strokeDasharray="4,4" />
          
          <circle r="4" fill="#fa36f5">
            <animateMotion dur="4s" repeatCount="indefinite" path="M 160,53 L 70,187 L 250,187 Z" />
          </circle>
        </svg>

        {/* Node A (Center Top): SheBuilds */}
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 flex flex-col items-center group font-sans">
          <div className="h-14 w-14 rounded-full bg-black border-2 border-brand-pink flex items-center justify-center text-white text-xs font-black shadow-[0_0_12px_rgba(141,8,190,0.5)] transform group-hover:scale-105 transition-transform duration-200">
            SBC
          </div>
          <span className="text-[9px] font-mono text-[#e2c5ff] font-bold mt-1 bg-brand-pink/25 px-2 py-0.5 rounded border border-brand-pink/30">Network</span>
        </div>

        {/* Node B (Bottom Left): Rajalakshmi */}
        <div className="absolute bottom-[8%] left-[8%] flex flex-col items-center group font-sans">
          <div className="h-14 w-14 rounded-full bg-black border-2 border-[#cf00a0] flex items-center justify-center text-white text-xs font-black shadow-[0_0_12px_rgba(207,0,160,0.5)] transform group-hover:scale-105 transition-transform duration-200">
            REC
          </div>
          <span className="text-[9px] font-mono text-white mt-1 bg-white/5 px-2 py-0.5 rounded border border-white/10">College</span>
        </div>

        {/* Node C (Bottom Right): Intellexa */}
        <div className="absolute bottom-[8%] right-[8%] flex flex-col items-center group font-sans">
          <div className="h-14 w-14 rounded-full bg-black border-2 border-brand-pink flex items-center justify-center text-[#fa36f5] text-xs font-black shadow-[0_0_12px_rgba(141,8,190,0.5)] transform group-hover:scale-105 transition-transform duration-200">
            INT
          </div>
          <span className="text-[9px] font-mono text-white mt-1 bg-white/5 px-2 py-0.5 rounded border border-white/10">Club</span>
        </div>
      </div>
    </div>
  </div>
);

// Blooming Flower Petal representation for criteria
const BloomingFlowerPetal = ({ num, title, desc }: { num: string; title: string; desc: string }) => {
  const [isBlooming, setIsBlooming] = useState(false);

  return (
    <div 
      onMouseEnter={() => setIsBlooming(true)}
      onMouseLeave={() => setIsBlooming(false)}
      className="relative liquid-glass rounded-3xl p-8 hover:border-brand-pink/40 border border-white/5 transition-all duration-300 group flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      {/* Decorative blooming flower vector background */}
      <div className="absolute -right-6 -bottom-6 w-32 h-32 opacity-15 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-brand-pink transform origin-center animate-spin" style={{ animationDuration: '30s' }}>
          <path d="M50 50 C40 30, 20 40, 50 50 C60 30, 80 40, 50 50 C40 70, 20 60, 50 50 C60 70, 80 60, 50 50 C30 40, 40 20, 50 50 C70 40, 60 20, 50 50 C30 60, 40 80, 50 50 C70 60, 60 80, 50 50" stroke="#8d08be" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <span className="text-[10px] font-mono text-brand-pink font-bold bg-brand-pink/15 px-3 py-1 rounded-full border border-brand-pink/30 uppercase tracking-widest">
            Petal {num}
          </span>
          <div className="relative h-5 w-5">
            <span className={`absolute inset-0 rounded-full bg-brand-pink/20 transition-transform duration-500 ${isBlooming ? 'scale-150 opacity-100' : 'scale-100 opacity-45 animate-ping'}`} />
            <span className="absolute inset-1.5 rounded-full bg-brand-pink" />
          </div>
        </div>

        <h4 className="text-xl font-bold text-white mb-3 group-hover:text-brand-pink transition-colors duration-300 font-sans">
          {title}
        </h4>
        <p className="text-xs text-white/60 leading-relaxed">
          {desc}
        </p>
      </div>

      <div className="text-[10px] text-white/35 uppercase tracking-widest font-mono pt-4 border-t border-white/5 mt-6">
        {isBlooming ? '🌸 Petal Fully Bloomed' : 'Hover to Bloom Petal'}
      </div>
    </div>
  );
};

export default function About({ onRegisterClick }: AboutProps) {
  const handleScrollToEligibility = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('participation-criteria');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="about" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background glow of vivid neon pink */}
      <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-brand-pink/10 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute left-1/4 bottom-10 w-[300px] h-[300px] bg-brand-pink/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.25em] text-brand-pink font-bold mb-3 flex items-center gap-2">
            <span className="h-0.5 w-6 bg-brand-pink rounded-full inline-block"></span>
            About the Initiative
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight uppercase font-sans">
            Connecting <span className="text-gradient-pink font-black font-sans">Talent</span>, <span className="text-gradient-pink font-black font-sans">Technology</span>, and <span className="text-gradient-pink font-black font-sans">Opportunities</span>.
          </h3>
        </div>

        {/* Bento Grid Concept */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Bento item 1: SheBuilds Chennai definition (Spans 2 cols) */}
          <div className="md:col-span-2 liquid-glass rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:border-brand-pink/30 transition-all duration-300 group neon-glow-pink">
            <div>
              <Community3DVisual />
              <h4 className="text-2xl font-bold text-white mb-4 text-center font-sans">
                SheBuilds Chennai Community
              </h4>
              <p className="text-white/70 text-sm leading-relaxed mb-6 text-center max-w-2xl mx-auto font-sans">
                SheBuilds is a community-driven initiative focused exclusively on empowering women in technology and innovation. By bridging the gap between abstract skill development and real-world exposure, we deliver events, high-impact mentorship, and global collaborations to nurture the next generation of female leaders.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 text-center font-sans">
              <div>
                <span className="block text-xl md:text-2xl font-black text-white tracking-tight">12,000+</span>
                <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold">Members</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-black text-white tracking-tight">500+</span>
                <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold">Events</span>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-black text-white tracking-tight">70+</span>
                <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold">Speakers</span>
              </div>
            </div>
          </div>

          {/* Bento item 2: The Core Event vision */}
          <div className="liquid-glass rounded-3xl p-8 flex flex-col justify-between hover:border-brand-pink/30 transition-all duration-300">
            <div>
              <Vision3DVisual />
              <h4 className="text-xl font-bold text-white mb-3 text-center font-sans">
                Event Vision 
              </h4>
              <p className="text-white/60 text-xs leading-relaxed mb-4 text-center">
                To empower women in technology by creating an inclusive space where they can build, innovate, and lead with confidence.
              </p>
              <ul className="space-y-2 text-white/80 text-[11px] max-w-xs mx-auto font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-brand-pink font-bold">•</span>
                  Encourage active digital tech innovation.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-pink font-bold">•</span>
                  Strengthen technical prototype-building.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-pink font-bold">•</span>
                  Foster creative leadership streams.
                </li>
              </ul>
            </div>
            
            <button
              onClick={handleScrollToEligibility}
              className="mt-6 flex items-center justify-center gap-1.5 self-center text-[10px] font-bold uppercase tracking-wider text-brand-pink hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Learn eligibility criteria
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          
        </div>

        {/* Bento Row 2: Gratitude block and Host Partners info */}
        <div className="space-y-6">
          
          {/* Crossover Synergy Map between SheBuilds, REC and Intellexa */}
          <SynergyMatrix />

          {/* Head-lined Eligibility garden blooming petals */}
          <div id="participation-criteria" className="pt-8 scroll-mt-24">
            <h4 className="text-xl font-bold uppercase tracking-widest font-sans text-white text-center mb-8">
              Participation Criteria & Blooming Options
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <BloomingFlowerPetal 
                num="01" 
                title="Women Exclusively" 
                desc="Exclusively open to female founders, innovators, developers, students, and technology enthusiasts who want to build a better future."
              />
              <BloomingFlowerPetal 
                num="02" 
                title="Team Composition" 
                desc="Form teams containing 2 to 3 members. Combine multiple disciplines like front-end coding, API engineering, or user experience architecture."
              />
              <BloomingFlowerPetal 
                num="03" 
                title="Diverse Tracks" 
                desc="Open to all educational courses, backgrounds, and tech fields. Whether you write raw code, build wireframes, or design systems, your ideas matter!"
              />
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
