import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldAlert, BookOpen, Rocket, Sparkles, ArrowRight, Layers, FileText, CheckCircle } from 'lucide-react';
import { pathways } from '../data';

interface PrizesProps {
  onRegisterClick: () => void;
}

export default function Prizes({ onRegisterClick }: PrizesProps) {
  const [activeRoute, setActiveRoute] = useState<number>(0);

  const getPathwayIcon = (idx: number) => {
    switch (idx) {
      case 0: return ShieldAlert;
      case 1: return BookOpen;
      case 2: return Rocket;
      default: return Sparkles;
    }
  };

  const routeDetails = [
    {
      title: "Converting Ideas into Patents",
      intro: "Transform your hackathon prototype into a legally protected invention. Our IP Cell works alongside teams to draft provisional patents.",
      steps: [
        { label: "IP Auditing", desc: "Evaluate novel features of your code/hardware prototype." },
        { label: "Prior Art Scan", desc: "Scan global databases to confirm uniqueness of design." },
        { label: "Drafting Provisional", desc: "Submit the patent application outline to the Indian Patent Office." }
      ]
    },
    {
      title: "Publishing Research Papers",
      intro: "Empower your technical outputs by writing and submitting structured academic papers to leading journals.",
      steps: [
        { label: "Draft Synthesis", desc: "Organize architecture, data flows, and outcomes into standard paper format." },
        { label: "Peer Review", desc: "Review with senior REC professors and institutional advisors." },
        { label: "Journal Submission", desc: "Submit to reputable IEEE, Springer, or Elsevier conferences/journals." }
      ]
    },
    {
      title: "Building Startup Ventures",
      intro: "Move from a weekend prototype to an active business. Secure initial seed checks and client channels.",
      steps: [
        { label: "MVP Lock", desc: "Refine user flows and scale backend servers for real users." },
        { label: "Pitch Training", desc: "Participate in pitch clinics and model business plans." },
        { label: "Seed Matching", desc: "Pitch directly to local angel syndicates and early-stage funds." }
      ]
    },
    {
      title: "Exploring Incubation & Growth",
      intro: "Join institutional co-working cells, leverage physical lab space, and deploy solutions in production.",
      steps: [
        { label: "REC Incubator", desc: "Access free workspace cabins, high-speed servers, and corporate advice." },
        { label: "Enterprise Pilots", desc: "Connect with local industries to test prototypes in live operations." },
        { label: "Scale Scaling", desc: "Acquire secondary funding grants to transition into stable production." }
      ]
    }
  ];

  return (
    <section id="prizes" className="py-28 bg-[#030008] relative overflow-hidden">
      {/* Glow layers */}
      <div className="absolute left-[70%] top-[40%] w-[450px] h-[450px] bg-brand-pink/10 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute left-[10%] bottom-[10%] w-[350px] h-[350px] bg-brand-pink/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink/15 rounded-md border border-brand-pink/30 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-ping" />
            <span className="text-[10px] uppercase tracking-widest font-mono text-white">03 / Rewards & Outcomes</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight uppercase font-sans">
            Rewards & <span className="text-gradient-pink font-extrabold text-shadow font-sans">Ecosystem Pathways</span>
          </h2>
        </div>

        {/* Master combined container */}
        <div className="relative bg-[#0e051a]/40 border border-white/5 rounded-3xl p-8 md:p-12 hover:border-brand-pink/30 transition-all duration-300 overflow-hidden neon-glow-pink">
          <div className="absolute inset-0 cyber-dots pointer-events-none opacity-20" />

          {/* Top Half: Combined Huge ₹30,000+ Prize Pool Display */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 pb-12 border-b border-white/5 mb-12">
            
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink/15 rounded-md border border-brand-pink/30">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-mono text-white font-bold">Consolidated Prize Pool</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase leading-none font-sans">
                ₹30,000+ <span className="text-brand-pink font-normal lowercase">in cumulative prizes</span>
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xl">
                Stand a chance to win significant cash awards, prototype grants, and post-event mentorship to scale your prototype. All participants receive verified digital certificates.
              </p>

              {/* Holographic prize list details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[9px] font-mono text-brand-pink uppercase tracking-widest block mb-1">Winner</span>
                  <span className="text-lg font-black text-white">₹15,000</span>
                  <span className="text-[10px] text-white/50 block font-mono">Cash + Seed Grant</span>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[9px] font-mono text-[#b21eff] uppercase tracking-widest block mb-1">Runner Up</span>
                  <span className="text-lg font-black text-white">₹10,000</span>
                  <span className="text-[10px] text-white/50 block font-mono">Cash + Lab Access</span>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-1">Second Runner</span>
                  <span className="text-lg font-black text-white">₹5,000</span>
                  <span className="text-[10px] text-white/50 block font-mono">Cash + Mentorship</span>
                </div>
              </div>
            </div>

            {/* Giant Glowing Holographic Reward Token element */}
            <div className="relative h-48 w-48 shrink-0 flex items-center justify-center filter drop-shadow-[0_0_20px_rgba(141,8,190,0.55)] group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-pink to-[#b21eff] opacity-15 animate-pulse" />
              {/* Outer rotating borders */}
              <div className="absolute inset-2 rounded-full border-2 border-dashed border-brand-pink/50 animate-[spin_18s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-white/10" />
              
              <div className="absolute h-32 w-32 rounded-full bg-black/60 border-2 border-brand-pink/40 backdrop-blur-md flex flex-col items-center justify-center shadow-lg">
                <Award className="h-7 w-7 text-brand-pink mb-1.5 animate-bounce" style={{ animationDuration: '3s' }} />
                <span className="text-2xl font-black text-white tracking-tight">₹30K+</span>
                <span className="text-[8px] font-mono text-white/50 uppercase tracking-widest">Awards Pool</span>
              </div>
            </div>

          </div>

          {/* Bottom Half: "Beyond the Hackathon" pathway tiles nested right in the same Container */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Pathways Selector List (Spans 5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="mb-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-pink font-bold block mb-1 font-mono">
                  Development Incubators
                </span>
                <h4 className="text-xl font-bold text-white uppercase font-sans">
                  Post-Hackathon Ecosystem Roads
                </h4>
              </div>

              {routeDetails.map((path, idx) => {
                const IconComp = getPathwayIcon(idx);
                const isActive = activeRoute === idx;

                return (
                  <button 
                    key={idx}
                    onClick={() => setActiveRoute(idx)}
                    className={`p-4 rounded-2xl border transition-all duration-300 text-left cursor-pointer flex items-center justify-between gap-4 ${isActive ? 'bg-brand-pink border-white shadow-[0_0_15px_rgba(141,8,190,0.4)] text-white scale-[1.02]' : 'bg-white/5 border-white/5 hover:border-brand-pink/35 text-white/60 hover:text-white'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${isActive ? 'bg-black/30 text-white' : 'bg-black text-brand-pink border border-white/5'}`}>
                        <IconComp className="h-5 w-5" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono opacity-50 block uppercase">Route 0{idx + 1}</span>
                        <span className="text-sm font-bold font-sans">{path.title.split(' ')[2] || path.title.split(' ')[0]}</span>
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${isActive ? 'translate-x-1' : 'opacity-40'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Tech-Tree Panel (Spans 7 cols) */}
            <div className="lg:col-span-7 p-8 bg-[#0a0514]/40 border border-white/5 rounded-3xl flex flex-col justify-between min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoute}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-brand-pink uppercase font-bold bg-brand-pink/15 px-3 py-1 rounded border border-brand-pink/20">
                      Route 0{activeRoute + 1} Details
                    </span>
                    <h4 className="text-2xl font-black text-white uppercase tracking-tight font-sans mt-3">
                      {routeDetails[activeRoute].title}
                    </h4>
                    <p className="text-xs text-white/65 mt-2 leading-relaxed font-sans">
                      {routeDetails[activeRoute].intro}
                    </p>
                  </div>

                  {/* Connected Step Steps pipeline */}
                  <div className="relative pt-2 pl-4">
                    {/* Vert line connector */}
                    <div className="absolute left-6 top-4 bottom-4 w-[2px] bg-brand-pink/20" />

                    <div className="space-y-5 relative">
                      {routeDetails[activeRoute].steps.map((step, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-4">
                          {/* Circle indicator */}
                          <div className="h-6 w-6 rounded-full bg-black border-2 border-brand-pink flex items-center justify-center z-10 shrink-0 text-[10px] font-mono text-white font-bold">
                            {sIdx + 1}
                          </div>
                          
                          <div className="space-y-0.5">
                            <h5 className="text-xs font-bold text-white font-sans">{step.label}</h5>
                            <p className="text-[11px] text-white/50 leading-relaxed font-sans">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[10px] font-mono text-white/45 italic">*Mentorship channels remain active for 6 months post-event.</span>
                <button
                  onClick={onRegisterClick}
                  className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black py-2.5 px-6 rounded-full text-xs font-black uppercase tracking-wider transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Secure Spot
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
