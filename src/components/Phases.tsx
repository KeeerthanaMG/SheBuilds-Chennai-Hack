import { Calendar, Search, Lightbulb, CheckCircle2, Users, ArrowUpRight } from 'lucide-react';
import { importantDates, evaluationCriteria } from '../data';

interface PhasesProps {
  onRegisterClick: () => void;
}

export default function Phases({ onRegisterClick }: PhasesProps) {
  // We can represent each milestone on the visual timeline card
  const getMilestoneBadgeStyle = (event: string) => {
    if (event.includes('Finale') || event.includes('August')) {
      return 'bg-gradient-to-r from-brand-pink to-[#b21eff] text-white shadow-[0_0_15px_rgba(141,8,190,0.4)] border border-brand-pink/40 font-bold';
    }
    return 'bg-white/5 text-brand-pink border border-brand-pink/30 font-bold';
  };

  return (
    <section id="phases" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Visual neon ambient layout backgrounds */}
      <div className="absolute left-1/3 top-10 w-[300px] h-[300px] bg-brand-pink/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute right-10 bottom-1/3 w-[350px] h-[350px] bg-brand-pink/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] text-brand-pink font-extrabold border border-brand-pink/30 bg-brand-pink/15 rounded-full px-5 py-1.5 inline-block mb-4 font-mono">
            Hackathon Roadmap
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none uppercase font-sans">
            The Hackathon <span className="text-gradient-pink font-sans">Journey</span>
          </h2>
          <p className="text-white/60 text-sm mt-4">
            A seamless timeline progressing from our initial nation-wide online problem ideation phase to our 24-hour physical engineering sprint in Chennai.
          </p>
        </div>

        {/* 1. Dynamic Integrated Milestones Road (Dates & Timeline blended) */}
        <div className="mb-24">
          <h3 className="text-lg font-black text-white text-center pb-8 uppercase tracking-widest font-mono">
            📌 Key Dates & Deadlines
          </h3>

          <div className="relative">
            {/* Gray/Pink background line for desktop layout */}
            <div className="hidden lg:block absolute top-[100px] left-[5%] right-[5%] h-0.5 bg-gradient-to-r from-brand-pink/10 via-brand-pink/40 to-purple-800/10 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {importantDates.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`relative liquid-glass rounded-3xl p-8 hover:border-brand-pink/40 border border-white/5 transition-all duration-300 group flex flex-col justify-between overflow-hidden cursor-pointer ${
                    item.event.toLowerCase().includes('finale') ? 'bg-gradient-to-b from-brand-pink/10 to-black border-brand-pink/30' : ''
                  }`}
                >
                  {/* Rotating radial shine overlay */}
                  <div className="absolute inset-0 bg-radial-gradient from-brand-pink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div>
                    {/* Index Counter Badge */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-3xl font-black text-white/10 font-mono tracking-tight group-hover:text-brand-pink/20 transition-all">
                        0{idx + 1}
                      </span>
                      <span className={`text-[9px] uppercase tracking-widest font-mono px-3 py-1 rounded-full ${getMilestoneBadgeStyle(item.event)}`}>
                        {idx === 0 ? 'Start Node' : idx === 3 ? 'Final Milestone' : 'Milestone'}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold uppercase text-white/55 font-mono tracking-wider">
                      {item.event}
                    </h4>
                    {/* Date rendered extremely big and visible as requested */}
                    <p className={`text-2xl md:text-3.5xl font-extrabold tracking-tight mt-2 font-sans ${
                      item.event.toLowerCase().includes('finale') || idx === 3
                        ? 'text-shadow bg-gradient-to-r from-white via-brand-pink to-brand-pink bg-clip-text text-transparent' 
                        : 'text-white'
                    }`}>
                      {item.date}
                    </p>
                  </div>

                  <p className="text-xs text-white/60 leading-relaxed mt-4 pt-4 border-t border-white/5 font-sans">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Dual Phase Detailed Breakdowns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          
          {/* Phase 1 Card */}
          <div className="liquid-glass rounded-3xl p-8 md:p-10 hover:border-brand-pink/30 transition-all border border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-brand-pink bg-brand-pink/10 px-3 py-1 rounded-md border border-brand-pink/20">
                    Phase 1
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white mt-3 font-sans">
                    Online Innovation Challenge
                  </h3>
                </div>
                <div className="text-white/20 font-serif italic text-6xl select-none">01</div>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6 font-sans">
                Teams will select a sustainable challenge aligned with the <strong>United Nations SDG Themes</strong>, formulate a specific problem statement, and validate a working digital solution architecture. Submit your complete presentation and wireframe proposal through the Unstop platform.
              </p>

              {/* Steps */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white/5 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-xs text-brand-pink font-bold border border-white/10 shrink-0">1</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Theme Selection:</strong> Match real-world needs with SDG initiatives like climate, energy, or education.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white/5 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-xs text-brand-pink font-bold border border-white/10 shrink-0">2</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Validation Approach:</strong> Map data flows, target users, and key software architectures.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white/5 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-xs text-brand-pink font-bold border border-white/10 shrink-0">3</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Online Submission:</strong> Upload findings via Unstop template before June 30, 2026.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <Calendar className="h-4 w-4 text-brand-pink" />
                <span>Runs: June 1 – June 30, 2026</span>
              </div>
              
              <button
                onClick={onRegisterClick}
                className="liquid-glass hover:bg-white/5 hover:border-brand-pink/40 text-[10px] text-white uppercase tracking-wider font-bold py-2.5 px-5 rounded-full flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                Submit Idea
                <ArrowUpRight className="h-3.5 w-3.5 text-white" />
              </button>
            </div>
          </div>

          {/* Phase 2 Card */}
          <div className="liquid-glass rounded-3xl p-8 md:p-10 hover:border-brand-pink/30 border-2 border-brand-pink/20 transition-all relative group flex flex-col justify-between neon-glow-pink">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-white bg-brand-pink/40 px-3 py-1 rounded-md border border-brand-pink/20">
                    Phase 2
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white mt-3 font-sans">
                    Offline Grand Finale
                  </h3>
                </div>
                <div className="text-brand-pink/20 font-serif italic text-6xl select-none">02</div>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6 font-sans">
                The <strong>Top 50 shortlisted teams</strong> advance to the intensive <strong>24-hour offline hackathon</strong> at Rajalakshmi Engineering College campus, Chennai. Unlike general hackathons, teams receive exclusive live problem statements at the start!
              </p>

              {/* Bullet details */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-pink/20 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-xs text-brand-pink font-bold border border-brand-pink/30 shrink-0">✓</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>On-Spot Challenges:</strong> Ideate and prototype under real-time conditions rather than working on pre-made projects.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-pink/20 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-xs text-brand-pink font-bold border border-brand-pink/30 shrink-0">✓</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Physical Mentorship:</strong> Direct code and hardware assistance from outstanding architects and cloud developers.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-pink/20 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-xs text-brand-pink font-bold border border-brand-pink/30 shrink-0">✓</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Industry Panel Pitch:</strong> Present live working demos directly to enterprise leaders and technical founders.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <Calendar className="h-4 w-4 text-brand-pink animate-pulse" />
                <span>Hosting: August 1–2, 2026 (REC Chennai)</span>
              </div>
              
              <button
                onClick={onRegisterClick}
                className="bg-white hover:bg-gray-100 text-[10px] text-black uppercase tracking-wider font-bold py-2.5 px-5 rounded-full flex items-center justify-center gap-1.5 transition-all outline-none cursor-pointer"
              >
                Register Now
                <ArrowUpRight className="h-3.5 w-3.5 text-black" />
              </button>
            </div>
          </div>

        </div>

        {/* 3. Evaluation Process Segment */}
        <div className="py-12 border-t border-white/5">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h3 className="text-2xl font-black text-white mb-2 uppercase font-sans">
              Our Evaluation Blueprint
            </h3>
            <p className="text-[10px] font-mono text-brand-pink uppercase tracking-widest font-bold">
              Reviewed rigorously by specialized industry jury members
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {evaluationCriteria.map((item, idx) => {
              const getIcon = () => {
                switch(idx) {
                  case 0: return Search;
                  case 1: return Lightbulb;
                  case 2: return CheckCircle2;
                  default: return Users;
                }
              };
              const IconComp = getIcon();
              return (
                <div key={idx} className="liquid-glass rounded-2xl p-6 hover:border-brand-pink/20 transition-all duration-300">
                  <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 text-brand-pink">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2 tracking-wide uppercase font-sans">
                    {item.title}
                  </h4>
                  <p className="text-xs text-white/50 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
