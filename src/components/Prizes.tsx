import { useState } from 'react';
import { Award, ShieldAlert, BookOpen, Rocket, Sparkles, ArrowRight } from 'lucide-react';
import { pathways } from '../data';

interface PrizesProps {
  onRegisterClick: () => void;
}

export default function Prizes({ onRegisterClick }: PrizesProps) {
  const [activePathway, setActivePathway] = useState<number | null>(null);

  // We map indices to corresponding lucide icons safely
  const getPathwayIcon = (idx: number) => {
    switch (idx) {
      case 0: return ShieldAlert;
      case 1: return BookOpen;
      case 2: return Rocket;
      default: return Sparkles;
    }
  };

  return (
    <section id="prizes" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background glow of vivid neon pink */}
      <div className="absolute left-[70%] top-[40%] w-[400px] h-[400px] bg-brand-pink/10 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute left-[10%] bottom-[10%] w-[300px] h-[300px] bg-brand-pink/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-brand-pink font-bold border border-brand-pink/20 bg-brand-pink/10 rounded-full px-4 py-1.5 inline-block mb-3 font-mono">
            Rewards & Post-Hackathon Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase font-sans">
            Rewards & <span className="text-gradient-pink font-extrabold text-shadow font-sans">Ecosystem Pathways</span>
          </h2>
        </div>

        {/* Master combined container */}
        <div className="relative liquid-glass rounded-3xl p-8 md:p-12 hover:border-brand-pink/30 transition-all duration-300 overflow-hidden neon-glow-pink border border-white/5">
          {/* Subtle cyber tech matrix background elements */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 pointer-events-none" />

          {/* Top Half: Combined Huge ₹30,000+ Prize Pool Display */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 pb-12 border-b border-white/10 mb-12">
            
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink/15 rounded-md border border-brand-pink/30">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-ping" />
                <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-white">Consolidated Prize Pool</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase leading-none font-sans">
                ₹30,000+ <span className="text-brand-pink font-semibold lowercase">in cumulative prizes</span>
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xl">
                Stand a chance to win significant cash awards and prototype grants designed to turn your project submission into a fully functioning tech reality. All participants receive industry-verified certificates.
              </p>
            </div>

            {/* Giant Glowing Holographic Reward Token element */}
            <div className="relative h-44 w-44 shrink-0 flex items-center justify-center filter drop-shadow-[0_0_20px_rgba(141,8,190,0.55)] group-hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-pink to-[#b21eff] opacity-15 animate-pulse" />
              {/* Outer rotating borders */}
              <div className="absolute inset-2 rounded-full border-2 border-dashed border-brand-pink/50 animate-[spin_18s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-white/10" />
              
              <div className="absolute h-28 w-28 rounded-full bg-black/45 border-2 border-brand-pink/40 backdrop-blur-md flex flex-col items-center justify-center shadow-lg">
                <Award className="h-6 w-6 text-brand-pink mb-1 animate-bounce" style={{ animationDuration: '3s' }} />
                <span className="text-xl font-black text-white tracking-tight">₹30K</span>
                <span className="text-[9px] font-mono text-white/50 uppercase tracking-widest">Awards</span>
              </div>
            </div>

          </div>

          {/* Bottom Half: "Beyond the Hackathon" pathway tiles nested right in the same Container */}
          <div className="relative z-10">
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-pink font-bold block mb-1 font-mono">
                Development Incubators
              </span>
              <h4 className="text-xl font-bold text-white uppercase font-sans">
                Post-Hackathon Ecosystem Roads
              </h4>
              <p className="text-xs text-white/60 mt-1 max-w-2xl">
                We believe innovation shouldn't end when the 24-hour clock runs out. Selected teams receive customized blueprints to scale, secure, and document their outcomes:
              </p>
            </div>

            {/* 4 Interactive pathway points */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pathways.map((path, idx) => {
                const IconComp = getPathwayIcon(idx);
                const isActive = activePathway === idx;

                return (
                  <div 
                    key={idx} 
                    onMouseEnter={() => setActivePathway(idx)}
                    onMouseLeave={() => setActivePathway(null)}
                    className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-brand-pink/40 hover:bg-white/[0.08] transition-all duration-300 flex flex-col justify-between group/path cursor-pointer"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <div className="h-10 w-10 rounded-xl bg-black/30 border border-white/10 flex items-center justify-center text-brand-pink group-hover/path:scale-110 transition-transform">
                          <IconComp className="h-5 w-5" />
                        </div>
                        <span className="text-[9px] font-mono text-white/35 uppercase">
                          Route 0{idx + 1}
                        </span>
                      </div>

                      <h5 className="text-sm font-bold text-white mb-2 tracking-wide font-sans group-hover/path:text-brand-pink transition-colors">
                        {path.title}
                      </h5>
                      <p className="text-xs text-white/50 leading-relaxed mb-4 leading-relaxed">
                        {path.desc}
                      </p>
                    </div>

                    <div className="text-[10px] uppercase text-brand-pink tracking-widest font-mono pt-3 border-t border-white/10 flex items-center gap-1 group-hover/path:translate-x-1 transition-transform">
                      <span>Inception</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Prompt Action banner */}
            <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-white/50 italic">
                *Mentorship channels remain active for 6 months post-event.
              </span>
              <button
                onClick={onRegisterClick}
                className="bg-white hover:bg-gray-100 text-[10px] text-black font-extrabold uppercase tracking-[0.2em] px-8 py-3.5 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 cursor-pointer flex items-center gap-1.5"
              >
                Register & Secure Seat
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
