import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Network, School, ArrowRight, Activity, Terminal, Shield } from 'lucide-react';

interface AboutProps {
  onRegisterClick: () => void;
}

export default function About({ onRegisterClick }: AboutProps) {
  const [selectedNode, setSelectedNode] = useState<'sbc' | 'rec' | 'int'>('sbc');
  const [activePetal, setActivePetal] = useState<number>(0);

  const nodeData = {
    sbc: {
      title: "SheBuilds Community Network",
      tag: "⚡ Ecosystem Organizer",
      desc: "SheBuilds operates as a grassroots national network, enabling women to launch high-tier software careers, work alongside elite guides, and design prototypes that address critical development problems.",
      details: [
        "Reaching 12,000+ members across India",
        "Over 500+ workshops and hackathons organized",
        "Direct connection to top startup incubators"
      ],
      stats: { primary: "12K+", secondary: "Network Members" }
    },
    rec: {
      title: "Rajalakshmi Engineering College",
      tag: "🏢 Host Partner & Infrastructure",
      desc: "Rajalakshmi Engineering College provides state-of-the-art laboratory cabins, high-speed computing servers, robust networking systems, and comfortable offline accommodations for all shortlisted teams.",
      details: [
        "Advanced high-performance server grids",
        "24/7 technical laboratory cabins",
        "Fully sponsored dining and refreshments"
      ],
      stats: { primary: "REC", secondary: "Host Campus" }
    },
    int: {
      title: "Intellexa REC Tech Club",
      tag: "🧠 Student Operations Cohort",
      desc: "Intellexa REC coordinates onsite logistical systems, guides participants, maintains physical workspace allocations, and designs the internal tracking software to ensure a fluid timeline.",
      details: [
        "50+ expert student volunteers and helpers",
        "Live technical assistance desks",
        "Direct mentorship matching channels"
      ],
      stats: { primary: "INT", secondary: "Operations Club" }
    }
  };

  const petals = [
    {
      num: "01",
      title: "Women Exclusively",
      desc: "Exclusively open to female founders, innovators, developers, students, and technology enthusiasts who want to build a better future through digital engineering.",
      spec: "18+ Years • All Tech Fields"
    },
    {
      num: "02",
      title: "Team Composition",
      desc: "Form teams containing 2 to 3 members. Combine multiple disciplines like front-end coding, API engineering, or user experience architecture.",
      spec: "2-3 Members • Cross-Disciplinary"
    },
    {
      num: "03",
      title: "Diverse Tracks",
      desc: "Open to all educational courses, backgrounds, and tech fields. Whether you write raw code, build wireframes, or design systems, your ideas matter!",
      spec: "Open Formats • Multi-Platform"
    }
  ];

  const handleScrollToEligibility = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('participation-criteria');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="about" className="py-28 bg-[#030008] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute right-0 top-1/4 w-[450px] h-[450px] bg-brand-pink/10 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute left-1/4 bottom-10 w-[350px] h-[350px] bg-brand-pink/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink/15 rounded-md border border-brand-pink/30 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-ping" />
            <span className="text-[10px] uppercase tracking-widest font-mono text-white">01 / System Overview</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight uppercase font-sans">
            Connecting <span className="text-gradient-pink font-extrabold font-sans">Talent</span>, <span className="text-gradient-pink font-extrabold font-sans">Technology</span>, & <span className="text-gradient-pink font-extrabold font-sans">Ecosystems</span>.
          </h2>
        </div>

        {/* Bento Dashboard Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          
          {/* Main Network Dashboard Console (Spans 7 cols) */}
          <div className="lg:col-span-7 liquid-glass-premium rounded-3xl p-8 flex flex-col justify-between hover:border-brand-pink/35 transition-all duration-300 relative overflow-hidden group">
            
            {/* Cyber Grid Lines */}
            <div className="absolute inset-0 cyber-dots pointer-events-none opacity-20" />
            
            <div>
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-brand-pink" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">Mission Center Dashboard</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-white/40 font-mono">
                  <Activity className="h-3.5 w-3.5 text-green-500 animate-pulse" />
                  <span>SYSTEM_UP</span>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-none font-sans">
                  The SheBuilds Initiative
                </h3>
                <p className="text-white/70 text-sm leading-relaxed max-w-2xl font-sans">
                  SheBuilds is a community-driven initiative focused exclusively on empowering women in technology and innovation. By bridging the gap between abstract skill development and real-world exposure, we deliver events, high-impact mentorship, and global collaborations to nurture the next generation of female leaders.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 text-center font-sans">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-brand-pink/5 transition-colors">
                    <span className="block text-2xl md:text-3xl font-black text-white tracking-tight">12K+</span>
                    <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold">Members</span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-brand-pink/5 transition-colors">
                    <span className="block text-2xl md:text-3xl font-black text-white tracking-tight">500+</span>
                    <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold">Events</span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-brand-pink/5 transition-colors">
                    <span className="block text-2xl md:text-3xl font-black text-white tracking-tight">70+</span>
                    <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono font-bold">Speakers</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Node: Core SBC_Cluster</span>
              <button 
                onClick={handleScrollToEligibility}
                className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-pink hover:text-white transition-colors duration-200"
              >
                Inspect Requirements <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Interactive Synergy Alliance Command Matrix (Spans 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Interactive Nodes Map */}
            <div className="liquid-glass rounded-3xl p-6 border border-white/5 relative overflow-hidden flex flex-col items-center justify-center min-h-[250px]">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-pink/5 to-transparent pointer-events-none" />
              
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'drop-shadow(0 0 8px rgba(141,8,190,0.5))' }}>
                {/* Connecting glowing Lines */}
                <line x1="50%" y1="28%" x2="25%" y2="72%" stroke="rgba(141,8,190,0.3)" strokeWidth="2.5" />
                <line x1="50%" y1="28%" x2="75%" y2="72%" stroke="rgba(141,8,190,0.3)" strokeWidth="2.5" />
                <line x1="25%" y1="72%" x2="75%" y2="72%" stroke="rgba(141,8,190,0.3)" strokeWidth="2.5" />
                
                {/* Moving signal lights */}
                <circle r="4" fill="#fa36f5">
                  <animateMotion dur="6s" repeatCount="indefinite" path="M 160,70 L 80,180 L 240,180 Z" />
                </circle>
              </svg>

              {/* Node Button 1: SheBuilds (SBC) */}
              <button 
                onClick={() => setSelectedNode('sbc')}
                className={`absolute top-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center group focus:outline-none z-10 cursor-pointer`}
              >
                <div className={`h-16 w-16 rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg border-2 transition-all duration-300 ${selectedNode === 'sbc' ? 'bg-brand-pink border-white scale-110 shadow-[0_0_20px_#8d08be]' : 'bg-black border-brand-pink hover:border-white'}`}>
                  <Network className="h-6 w-6" />
                </div>
                <span className={`text-[8px] font-mono font-bold mt-1 bg-brand-pink/25 px-2 py-0.5 rounded border border-brand-pink/30 transition-colors ${selectedNode === 'sbc' ? 'text-white border-white/50' : 'text-[#e2c5ff]'}`}>Network</span>
              </button>

              {/* Node Button 2: REC Host (REC) */}
              <button 
                onClick={() => setSelectedNode('rec')}
                className={`absolute bottom-[16%] left-[12%] flex flex-col items-center group focus:outline-none z-10 cursor-pointer`}
              >
                <div className={`h-16 w-16 rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg border-2 transition-all duration-300 ${selectedNode === 'rec' ? 'bg-brand-pink border-white scale-110 shadow-[0_0_20px_#8d08be]' : 'bg-black border-[#cf00a0] hover:border-white'}`}>
                  <School className="h-6 w-6" />
                </div>
                <span className={`text-[8px] font-mono font-bold mt-1 bg-white/5 px-2 py-0.5 rounded border border-white/10 transition-colors ${selectedNode === 'rec' ? 'text-white border-white/50' : 'text-white/60'}`}>Campus</span>
              </button>

              {/* Node Button 3: Intellexa (INT) */}
              <button 
                onClick={() => setSelectedNode('int')}
                className={`absolute bottom-[16%] right-[12%] flex flex-col items-center group focus:outline-none z-10 cursor-pointer`}
              >
                <div className={`h-16 w-16 rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg border-2 transition-all duration-300 ${selectedNode === 'int' ? 'bg-brand-pink border-white scale-110 shadow-[0_0_20px_#8d08be]' : 'bg-black border-brand-pink hover:border-white'}`}>
                  <Cpu className="h-6 w-6" />
                </div>
                <span className={`text-[8px] font-mono font-bold mt-1 bg-white/5 px-2 py-0.5 rounded border border-white/10 transition-colors ${selectedNode === 'int' ? 'text-white border-white/50' : 'text-white/60'}`}>Operations</span>
              </button>
            </div>

            {/* Dynamic Console readout for clicked Node */}
            <div className="liquid-glass rounded-3xl p-6 border border-white/5 flex-grow flex flex-col justify-between min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 text-left"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-brand-pink bg-brand-pink/10 px-2.5 py-1 rounded border border-brand-pink/20">
                      {nodeData[selectedNode].tag}
                    </span>
                    <span className="text-xl font-mono text-white/20 font-black">
                      {nodeData[selectedNode].stats.primary}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white uppercase font-sans">
                    {nodeData[selectedNode].title}
                  </h4>
                  <p className="text-xs text-white/70 leading-relaxed font-sans">
                    {nodeData[selectedNode].desc}
                  </p>

                  <ul className="space-y-1.5 pt-2 font-mono text-[10px] text-white/50">
                    {nodeData[selectedNode].details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-brand-pink rounded-full shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
          
        </div>

        {/* Dynamic Interactive Criteria Section */}
        <div id="participation-criteria" className="pt-16 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-mono text-brand-pink uppercase tracking-widest font-extrabold block mb-2">
              EXAMINATION BLUEPRINTS
            </span>
            <h3 className="text-3xl font-black uppercase text-white tracking-tight font-sans">
              Participation Tracks
            </h3>
            <p className="text-xs text-white/60 mt-2 font-sans">
              Connect with our three pillars of eligibility. Formulate your teams according to standard roster rules:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Graphic Floral Radial Node Indicator (Spans 5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-[#0a0514]/40 rounded-3xl border border-white/5 min-h-[350px]">
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Central hub */}
                <div className="absolute h-16 w-16 rounded-full bg-brand-pink/20 border border-brand-pink flex items-center justify-center shadow-[0_0_25px_#8d08be] z-20">
                  <Shield className="h-6 w-6 text-white" />
                </div>

                {/* Petals */}
                {petals.map((petal, idx) => {
                  // Calculate angle locations
                  const angle = (idx * 120) * (Math.PI / 180);
                  const radius = 90; // distance from center
                  const x = Math.sin(angle) * radius;
                  const y = -Math.cos(angle) * radius;

                  const isActive = activePetal === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => setActivePetal(idx)}
                      className="absolute flex flex-col items-center justify-center group focus:outline-none transition-all duration-300 z-10 cursor-pointer"
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                      }}
                    >
                      <div className={`h-12 w-12 rounded-full border flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-brand-pink border-white scale-110 shadow-[0_0_15px_rgba(141,8,190,0.7)]' : 'bg-black border-white/10 hover:border-brand-pink/50'}`}>
                        <span className="text-[10px] font-mono font-black text-white">{petal.num}</span>
                      </div>
                      <span className={`text-[8px] font-mono uppercase tracking-widest mt-1.5 px-2 py-0.5 rounded transition-all duration-300 ${isActive ? 'text-white bg-brand-pink/30 border border-brand-pink/40' : 'text-white/40'}`}>
                        {petal.title.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}

                {/* Orbit track ring */}
                <div className="absolute inset-4 rounded-full border border-dashed border-white/5 animate-[spin_40s_linear_infinite]" />
                <div className="absolute inset-10 rounded-full border border-brand-pink/15" />
              </div>
            </div>

            {/* Right: Detailed Card Content reader (Spans 7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-3 gap-2 border-b border-white/5 pb-2">
                {petals.map((petal, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePetal(idx)}
                    className={`py-3 text-center border-b-2 transition-all duration-300 focus:outline-none cursor-pointer ${activePetal === idx ? 'border-brand-pink text-white font-bold' : 'border-transparent text-white/40 hover:text-white/70'}`}
                  >
                    <span className="text-[10px] font-mono mr-1.5">{petal.num}</span>
                    <span className="text-xs uppercase tracking-wider font-sans">{petal.title.split(' ')[0]}</span>
                  </button>
                ))}
              </div>

              <div className="min-h-[220px] p-8 liquid-glass rounded-3xl border border-white/5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-pink font-bold">
                      Specification Track {petals[activePetal].num}
                    </span>
                    <span className="text-[10px] font-mono bg-white/5 border border-white/10 px-3 py-1 rounded text-white/60">
                      {petals[activePetal].spec}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black text-white uppercase tracking-tight font-sans">
                    {petals[activePetal].title}
                  </h4>
                  <p className="text-sm text-white/75 leading-relaxed leading-relaxed font-sans">
                    {petals[activePetal].desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-white/40 font-mono">Status: Ready for Team Formations</span>
                  <button
                    onClick={onRegisterClick}
                    className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black py-2.5 px-6 rounded-full text-xs font-bold transition-all transform active:scale-95 cursor-pointer"
                  >
                    Lock Team Now
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
