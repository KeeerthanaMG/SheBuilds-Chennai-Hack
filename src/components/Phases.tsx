import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Search, Lightbulb, CheckCircle2, Users, ArrowUpRight, Clock, MapPin, Zap } from 'lucide-react';
import { importantDates, evaluationCriteria, agenda } from '../data';

interface PhasesProps {
  onRegisterClick: () => void;
}

export default function Phases({ onRegisterClick }: PhasesProps) {
  const [activeDay, setActiveDay] = useState<'Saturday' | 'Sunday'>('Saturday');

  const getMilestoneBadgeStyle = (event: string) => {
    if (event.includes('Finale') || event.includes('August')) {
      return 'bg-gradient-to-r from-brand-pink to-brand-pink-light text-white shadow-[0_0_12px_rgba(141,8,190,0.4)] border border-brand-pink/30';
    }
    return 'bg-white/5 text-brand-pink border border-brand-pink/20';
  };

  // Helper to categorize agenda items
  const getAgendaCategory = (activity: string) => {
    const act = activity.toLowerCase();
    if (act.includes('evaluation')) {
      return { label: "Jury Check", color: "text-[#ff28a0] bg-[#ff28a0]/10 border-[#ff28a0]/20" };
    } else if (act.includes('mentor') || act.includes('guidance')) {
      return { label: "Expert Guide", color: "text-brand-pink-light bg-brand-pink-light/10 border-brand-pink-light/20" };
    } else if (act.includes('lunch') || act.includes('dinner') || act.includes('breakfast') || act.includes('refresh')) {
      return { label: "Energy Station", color: "text-green-400 bg-green-400/10 border-green-400/20" };
    } else if (act.includes('inauguration') || act.includes('ceremony') || act.includes('distribution')) {
      return { label: "Main Stage", color: "text-amber-400 bg-amber-400/10 border-amber-400/20" };
    } else {
      return { label: "Sprint Mode", color: "text-white/60 bg-white/5 border-white/10" };
    }
  };

  const filteredAgenda = agenda.filter(item => item.day === activeDay);

  return (
    <section id="phases" className="py-28 bg-[#030008] border-t border-white/5 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute left-1/3 top-1/4 w-[400px] h-[400px] bg-brand-pink/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute right-10 bottom-1/3 w-[350px] h-[350px] bg-brand-pink/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink/15 rounded-md border border-brand-pink/30 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-ping" />
            <span className="text-[10px] uppercase tracking-widest font-mono text-white">02 / Journey & Execution</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none uppercase font-sans">
            The Hackathon <span className="text-gradient-pink font-sans">Roadmap</span>
          </h2>
          <p className="text-white/60 text-xs mt-4 leading-relaxed font-sans max-w-lg mx-auto">
            A seamless timeline progressing from our initial nation-wide online problem ideation phase to our 24-hour physical engineering sprint in Chennai.
          </p>
        </div>

        {/* 1. Zigzag Milestones Timeline */}
        <div className="mb-32">
          <h3 className="text-lg font-black text-white text-center pb-12 uppercase tracking-widest font-mono flex items-center justify-center gap-2">
            <Calendar className="h-4 w-4 text-brand-pink" />
            <span>Key Milestones & Deadlines</span>
          </h3>

          <div className="relative max-w-5xl mx-auto">
            {/* Center line for desktop zigzag */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-pink/20 via-brand-pink/50 to-brand-pink-light/20 -translate-x-1/2" />

            <div className="space-y-12">
              {importantDates.map((item, idx) => {
                const isEven = idx % 2 === 0;
                
                return (
                  <div 
                    key={idx}
                    className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} md:justify-between w-full`}
                  >
                    {/* Glowing node point on center line */}
                    <div className="absolute left-4 md:left-1/2 h-4 w-4 rounded-full bg-black border-4 border-brand-pink shadow-[0_0_12px_#8d08be] -translate-x-1/2 z-20 mt-6" />

                    {/* Timeline card panel */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className={`w-[calc(100%-2.5rem)] md:w-[45%] ml-12 md:ml-0 bg-[#0e051a]/60 backdrop-blur-md border border-white/5 rounded-3xl p-8 hover:border-brand-pink/40 transition-all duration-300 relative group overflow-hidden ${
                        item.event.toLowerCase().includes('finale') ? 'border-brand-pink/35 bg-gradient-to-b from-brand-pink/10 to-transparent' : ''
                      }`}
                    >
                      {/* Decorative gradient dot */}
                      <div className="absolute -right-4 -top-4 w-12 h-12 rounded-full bg-brand-pink/10 filter blur-xl group-hover:scale-150 transition-all duration-500" />
                      
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-3xl font-black text-white/5 font-mono">0{idx + 1}</span>
                        <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full ${getMilestoneBadgeStyle(item.event)}`}>
                          {idx === 0 ? 'Start Node' : idx === 3 ? 'Final Stage' : 'Milestone'}
                        </span>
                      </div>

                      <h4 className="text-xs font-mono font-bold uppercase text-white/40 tracking-widest mb-1">
                        {item.event}
                      </h4>
                      <p className={`text-2xl md:text-3.5xl font-black tracking-tight font-sans ${
                        item.event.toLowerCase().includes('finale')
                          ? 'text-shadow bg-gradient-to-r from-white via-brand-pink-light to-brand-pink bg-clip-text text-transparent'
                          : 'text-white'
                      }`}>
                        {item.date}
                      </p>

                      <p className="text-xs text-white/60 leading-relaxed mt-4 pt-4 border-t border-white/5 font-sans">
                        {item.note}
                      </p>
                    </motion.div>
                    
                    {/* Empty placeholder panel to balance desktop grids */}
                    <div className="hidden md:block w-[45%]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Interactive Agenda Schedule Panel */}
        <div className="mb-32">
          <div className="max-w-4xl mx-auto liquid-glass-premium rounded-3xl p-8 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-brand-pink/5 to-transparent pointer-events-none" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5 mb-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-brand-pink" />
                  <h3 className="text-2xl font-black uppercase text-white tracking-tight font-sans">
                    Finale Live Schedule
                  </h3>
                </div>
                <p className="text-xs text-white/50 font-mono">
                  Offline hacking & jury tracking (Rajalakshmi Campus)
                </p>
              </div>

              {/* Day selection switches */}
              <div className="flex gap-2 p-1 bg-black/40 border border-white/5 rounded-xl self-stretch md:self-auto text-xs font-mono">
                <button
                  onClick={() => setActiveDay('Saturday')}
                  className={`flex-1 md:flex-none py-2.5 px-6 rounded-lg font-bold transition-all cursor-pointer ${activeDay === 'Saturday' ? 'bg-brand-pink text-white shadow-md' : 'text-white/40 hover:text-white/70'}`}
                >
                  Day 01 (Saturday)
                </button>
                <button
                  onClick={() => setActiveDay('Sunday')}
                  className={`flex-1 md:flex-none py-2.5 px-6 rounded-lg font-bold transition-all cursor-pointer ${activeDay === 'Sunday' ? 'bg-brand-pink text-white shadow-md' : 'text-white/40 hover:text-white/70'}`}
                >
                  Day 02 (Sunday)
                </button>
              </div>
            </div>

            {/* Schedule List */}
            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDay}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  {filteredAgenda.map((slot, sIdx) => {
                    const category = getAgendaCategory(slot.activity);
                    return (
                      <div 
                        key={sIdx}
                        className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-pink/20 hover:bg-brand-pink/5 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                      >
                        <div className="flex items-center gap-4">
                          {/* Clock indicator */}
                          <div className="h-10 w-10 rounded-xl bg-black border border-white/5 flex items-center justify-center text-brand-pink shrink-0">
                            <Clock className="h-4.5 w-4.5" />
                          </div>
                          
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono text-white/40">{slot.time}</span>
                            <h4 className="text-sm font-bold text-white group-hover:text-brand-pink-light transition-colors font-sans">
                              {slot.activity}
                            </h4>
                          </div>
                        </div>

                        {/* Category tag */}
                        <div className="flex items-center self-end sm:self-auto">
                          <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded border ${category.color}`}>
                            {category.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-white/40">
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-brand-pink" />
                <span>Rajalakshmi Campus, Thandalam, Chennai</span>
              </div>
              <span>Total Duration: 24h Offline Hackathon</span>
            </div>
          </div>
        </div>

        {/* 3. Detailed Dual Phase Breakdowns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32">
          
          {/* Phase 1 Card */}
          <div className="liquid-glass rounded-3xl p-8 md:p-10 hover:border-brand-pink/30 border border-white/5 flex flex-col justify-between group">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-pink bg-brand-pink/15 px-3 py-1 rounded border border-brand-pink/20">
                    Phase 1
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white mt-3 font-sans">
                    Online Innovation Challenge
                  </h3>
                </div>
                <div className="text-white/5 font-serif italic text-7xl select-none group-hover:text-brand-pink/10 transition-colors">01</div>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6 font-sans">
                Teams will select a sustainable challenge aligned with the <strong>United Nations SDG Themes</strong>, formulate a specific problem statement, and validate a working digital solution architecture. Submit your complete presentation and wireframe proposal through the Unstop platform.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white/5 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-[10px] text-brand-pink font-bold border border-white/10 shrink-0">1</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Theme Selection:</strong> Match real-world needs with SDG initiatives like climate, energy, or education.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white/5 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-[10px] text-brand-pink font-bold border border-white/10 shrink-0">2</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Validation Approach:</strong> Map data flows, target users, and key software architectures.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white/5 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-[10px] text-brand-pink font-bold border border-white/10 shrink-0">3</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Online Submission:</strong> Upload findings via Unstop template before June 30, 2026.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-white/60 text-xs font-mono">
                <Calendar className="h-4 w-4 text-brand-pink" />
                <span>Runs: June 1 – June 30, 2026</span>
              </div>
              
              <button
                onClick={onRegisterClick}
                className="bg-white hover:bg-gray-100 text-[10px] text-black uppercase tracking-wider font-black py-2.5 px-6 rounded-full flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                Submit Idea
                <ArrowUpRight className="h-3.5 w-3.5 text-black" />
              </button>
            </div>
          </div>

          {/* Phase 2 Card */}
          <div className="liquid-glass-premium rounded-3xl p-8 md:p-10 hover:border-brand-pink/35 border-2 border-brand-pink/20 transition-all relative group flex flex-col justify-between neon-glow-pink">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white bg-brand-pink/40 px-3 py-1 rounded border border-brand-pink/30">
                    Phase 2
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white mt-3 font-sans">
                    Offline Grand Finale
                  </h3>
                </div>
                <div className="text-brand-pink/10 font-serif italic text-7xl select-none group-hover:text-brand-pink/20 transition-colors">02</div>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6 font-sans">
                The <strong>Top 50 shortlisted teams</strong> advance to the intensive <strong>24-hour offline hackathon</strong> at Rajalakshmi Engineering College campus, Chennai. Unlike general hackathons, teams receive exclusive live problem statements at the start!
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-pink/20 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-[10px] text-brand-pink font-bold border border-brand-pink/30 shrink-0">✓</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>On-Spot Challenges:</strong> Ideate and prototype under real-time conditions rather than working on pre-made projects.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-pink/20 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-[10px] text-brand-pink font-bold border border-brand-pink/30 shrink-0">✓</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Physical Mentorship:</strong> Direct code and hardware assistance from outstanding architects and cloud developers.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-pink/20 h-6 w-6 mt-0.5 flex items-center justify-center font-mono text-[10px] text-brand-pink font-bold border border-brand-pink/30 shrink-0">✓</div>
                  <p className="text-xs text-white/80 font-sans">
                    <strong>Industry Panel Pitch:</strong> Present live working demos directly to enterprise leaders and technical founders.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-white/60 text-xs font-mono">
                <Calendar className="h-4 w-4 text-brand-pink animate-pulse" />
                <span>Hosting: August 1–2, 2026 (REC Chennai)</span>
              </div>
              
              <button
                onClick={onRegisterClick}
                className="bg-brand-pink hover:bg-brand-pink/80 text-[10px] text-white uppercase tracking-wider font-black py-2.5 px-6 rounded-full flex items-center justify-center gap-1.5 transition-all outline-none cursor-pointer"
              >
                Register Now
                <ArrowUpRight className="h-3.5 w-3.5 text-white" />
              </button>
            </div>
          </div>

        </div>

        {/* 4. Evaluation Process Segment */}
        <div className="py-12 border-t border-white/5">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h3 className="text-2xl font-black text-white mb-2 uppercase font-sans">
              Our Evaluation Blueprint
            </h3>
            <p className="text-[10px] font-mono text-brand-pink uppercase tracking-widest font-bold">
              Reviewed rigorously by specialized industry jury members
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <div key={idx} className="liquid-glass rounded-2xl p-6 hover:border-brand-pink/20 hover:bg-brand-pink/5 transition-all duration-300">
                  <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 text-brand-pink border border-white/5">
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
