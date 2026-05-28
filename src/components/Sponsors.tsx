import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowRight, ShieldCheck, Mail, Send, Terminal, Cpu, Database, Check } from 'lucide-react';
import { communityPartners } from '../data';

const titleSponsors = [
  { name: 'HappyFox', logoText: '🦊 HappyFox', url: 'https://happyfox.com', desc: 'Customer Support Software & Ticketing Systems' },
  { name: 'Balsamiq', logoText: '✏️ Balsamiq', url: 'https://balsamiq.com', desc: 'Rapid Wireframing & UX Design Tooling' }
];

const poweredBySponsors = [
  { name: 'ElevenLabs', logoText: '🗣️ ElevenLabs', url: 'https://elevenlabs.io', desc: 'Generative Voice & Audio Research AI' },
  { name: 'Notion', logoText: '📓 Notion', url: 'https://notion.so', desc: 'Connected Workspace & Knowledge Base Hub' }
];

const coPoweredSponsors = [
  { name: '.xyz', logoText: '🌐 .xyz', url: 'https://gen.xyz' },
  { name: 'Mastra', logoText: '🧠 Mastra', url: 'https://mastra.dev' },
  { name: 'Mako IT Lab', logoText: '⚡ Mako IT Lab', url: 'https://makoitlab.com' },
  { name: 'Wyntrix', logoText: '🛰️ Wyntrix', url: 'https://wyntrix.co' },
  { name: 'Interview Cake', logoText: '🍰 Interview Cake', url: 'https://interviewcake.com' },
  { name: 'Interview Buddy', logoText: '🤝 Interview Buddy', url: 'https://interviewbuddy.in' },
  { name: 'Navan', logoText: '💼 Navan', url: 'https://navan.com' },
  { name: 'Yuniq', logoText: '🦄 Yuniq', url: 'https://yuniq.io' }
];

const sponsorTiers = {
  title: {
    title: "Title Alliance",
    price: "₹1,50,000",
    color: "border-[#ff28a0] text-[#ff28a0]",
    perks: [
      "Exclusive Title placement on all flyers & platforms",
      "Two dedicated recruitment tables at physical finale",
      "On-stage keynote session (15 mins)",
      "Access to all shortlisted candidate profiles",
      "Sponsor challenge track creation rights"
    ]
  },
  gold: {
    title: "Powered By Tier",
    price: "₹85,000",
    color: "border-brand-pink-light text-brand-pink-light",
    perks: [
      "Prominent logo placement on website & venue banners",
      "One physical recruitment workspace booth",
      "5-minute presentation slot before final pitch",
      "Shared access to candidate resumes",
      "API/SDK integration priority list"
    ]
  },
  community: {
    title: "Community Partner",
    price: "In-Kind / Tech",
    color: "border-green-400 text-green-400",
    perks: [
      "Logo placement in collaborative communities block",
      "One shared workshop presentation slot",
      "Free credits / tool licensing for participants",
      "Social media highlight blast (1x)",
      "Digital certificates of collaboration"
    ]
  }
};

export default function Sponsors() {
  const [showPitchModal, setShowPitchModal] = useState(false);
  const [activeTier, setActiveTier] = useState<'title' | 'gold' | 'community'>('title');

  const midPoint = Math.ceil(communityPartners.length / 2);
  const row1Partners = [...communityPartners.slice(0, midPoint), ...communityPartners.slice(0, midPoint), ...communityPartners.slice(0, midPoint)];
  const row2Partners = [...communityPartners.slice(midPoint), ...communityPartners.slice(midPoint), ...communityPartners.slice(midPoint)];

  return (
    <section id="sponsors" className="py-28 bg-[#030008] border-t border-white/5 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] bg-brand-pink/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute left-10 bottom-1/4 w-[350px] h-[350px] bg-purple-900/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink/15 rounded-md border border-brand-pink/30 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-ping" />
            <span className="text-[10px] uppercase tracking-widest font-mono text-white">04 / Ecosystem Supporters</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none uppercase font-sans">
            Elite <span className="text-gradient-pink font-sans">Sponsors</span>
          </h2>
          <p className="text-white/60 text-xs mt-4 leading-relaxed font-sans max-w-md mx-auto">
            We are proud to collaborate with global brands and platforms supporting diversity in tech, code architecture, and software innovation.
          </p>
        </div>

        {/* Dynamic Sponsor Levels / Logo Sections */}
        <div className="space-y-16 mb-32 max-w-5xl mx-auto">
          
          {/* Group 1: Title Sponsors */}
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-pink font-extrabold block mb-6 font-mono">
              ★ Title Sponsors ★
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {titleSponsors.map((sop, idx) => (
                <a 
                  key={idx}
                  href={sop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-8 bg-[#0e051a]/60 backdrop-blur-sm border border-brand-pink/20 rounded-3xl hover:border-brand-pink/50 hover:bg-brand-pink/5 transition-all duration-300 group flex flex-col justify-between items-center h-40 text-center relative overflow-hidden neon-glow-pink"
                >
                  <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest self-end">Tier 01 // Title</span>
                  <div className="text-white font-black text-3xl tracking-wide font-sans uppercase group-hover:scale-105 transition-transform flex-grow flex items-center">
                    {sop.logoText}
                  </div>
                  <span className="text-[10px] font-mono text-white/50">{sop.desc}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Group 2: Powered By Sponsors */}
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-extrabold block mb-6 font-mono">
              ✦ Powered-By Partners ✦
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {poweredBySponsors.map((sop, idx) => (
                <a 
                  key={idx}
                  href={sop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 bg-[#0a0314]/40 border border-white/5 rounded-3xl hover:border-brand-pink/40 hover:bg-brand-pink/5 transition-all duration-300 group flex flex-col justify-between items-center h-32 text-center"
                >
                  <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest self-end">Tier 02 // Power</span>
                  <div className="text-white/90 font-extrabold text-xl tracking-wider font-sans uppercase group-hover:scale-105 transition-transform flex-grow flex items-center">
                    {sop.logoText}
                  </div>
                  <span className="text-[10px] font-mono text-white/40">{sop.desc}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Group 3: Co-Powered & Gold Sponsors */}
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-6 font-mono">
              • Co-Powered & Gold Sponsors •
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {coPoweredSponsors.map((sop, idx) => (
                <a 
                  key={idx}
                  href={sop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass rounded-2xl p-4 hover:border-brand-pink/30 hover:bg-brand-pink/5 transition-all duration-300 flex flex-col justify-between items-center h-24 text-center group cursor-pointer"
                >
                  <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest self-end">Tier 03</span>
                  <span className="text-xs sm:text-sm text-white/70 font-black tracking-widest uppercase font-mono group-hover:text-white transition-colors flex-grow flex items-center">
                    {sop.logoText}
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Interactive Sponsor Terminal Console */}
        <div className="mb-32 max-w-4xl mx-auto">
          <div className="relative bg-[#07020d] border border-white/10 rounded-3xl p-8 md:p-10 overflow-hidden neon-glow-pink">
            
            {/* Terminal Top bar decoration */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-8">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-brand-pink" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">Alliance Inquiry Terminal</span>
              </div>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Selector (Spans 4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-3 font-mono">
                <span className="text-[10px] text-white/30 uppercase block mb-1">SELECT_TIER_FOR_DECK</span>
                
                <button
                  onClick={() => setActiveTier('title')}
                  className={`py-3 px-4 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${activeTier === 'title' ? 'bg-[#ff28a0]/10 border-[#ff28a0] text-white shadow-md' : 'bg-white/5 border-white/5 text-white/40 hover:text-white/60'}`}
                >
                  <span>Title Tier</span>
                  <Cpu className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => setActiveTier('gold')}
                  className={`py-3 px-4 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${activeTier === 'gold' ? 'bg-brand-pink-light/10 border-brand-pink-light text-white shadow-md' : 'bg-white/5 border-white/5 text-white/40 hover:text-white/60'}`}
                >
                  <span>Powered By Tier</span>
                  <Database className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => setActiveTier('community')}
                  className={`py-3 px-4 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${activeTier === 'community' ? 'bg-green-400/10 border-green-400 text-white shadow-md' : 'bg-white/5 border-white/5 text-white/40 hover:text-white/60'}`}
                >
                  <span>Community Partner</span>
                  <Star className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Right Output details (Spans 8 cols) */}
              <div className="lg:col-span-8 p-6 bg-black/50 border border-white/5 rounded-2xl flex flex-col justify-between min-h-[250px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTier}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 text-left font-mono"
                  >
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-[10px] text-white/40">Tier: {sponsorTiers[activeTier].title}</span>
                      <span className="text-sm font-black text-brand-pink">{sponsorTiers[activeTier].price}</span>
                    </div>

                    <ul className="space-y-2 text-[11px] text-white/70">
                      {sponsorTiers[activeTier].perks.map((perk, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-green-400 shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-[10px] font-mono text-white/40">Status: Query Active // Ready to transmit</span>
                  <button
                    onClick={() => setShowPitchModal(true)}
                    className="w-full sm:w-auto group bg-white hover:bg-gray-100 text-[10px] text-black font-extrabold uppercase tracking-widest px-6 py-2.5 rounded-xl transition-all transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Request Pitch Deck
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Community Partners Double Row Police Line */}
        <div className="border-t border-white/5 pt-16 relative overflow-hidden">
          <div className="text-center mb-10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 block font-mono">
              • Collaborating Communities •
            </span>
            <p className="text-xs text-white/40 mt-1">Our dynamic ecosystem across national circles</p>
          </div>

          {/* Mask for fading edges of ticker tape */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#030008] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#030008] to-transparent z-10 pointer-events-none" />

          {/* Row 1: Left-to-Right Scrolling Police Line */}
          <div className="relative flex w-full mb-4 overflow-hidden">
            <div className="animate-infinite-scroll">
              {row1Partners.map((partner, idx) => (
                <div 
                  key={idx} 
                  className="mx-2 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 flex items-center justify-center gap-2 text-white hover:text-brand-pink hover:border-brand-pink/40 hover:bg-brand-pink/5 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-pulse" />
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Right-to-Left Reverse Scrolling Police Line */}
          <div className="relative flex w-full overflow-hidden">
            <div className="animate-infinite-scroll-reverse">
              {row2Partners.map((partner, idx) => (
                <div 
                  key={idx} 
                  className="mx-2 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 flex items-center justify-center gap-2 text-white hover:text-brand-pink hover:border-brand-pink/40 hover:bg-brand-pink/5 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Embedded Sponsorship Inquire Modal */}
      {showPitchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
          <div className="liquid-glass-premium border-brand-pink/30 rounded-3xl max-w-md w-full p-8 relative shadow-2xl overflow-hidden neon-glow-pink">
            
            <div className="text-center mb-6">
              <span className="text-[9px] font-mono tracking-widest uppercase text-brand-pink bg-brand-pink/10 px-3 py-1.5 border border-brand-pink/30 rounded-full inline-block mb-3">
                Corporate Ally Channel
              </span>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Partner Inquiry
              </h3>
              <p className="text-xs text-white/50 mt-1">
                Gain direct connection to the event organizing board
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <p className="text-xs text-white/70 leading-relaxed text-center">
                Please transmit your direct inquiry to our community inbox:
              </p>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center font-mono text-sm text-brand-pink font-bold hover:bg-brand-pink/10 transition-colors cursor-pointer select-all">
                shebuildsch@gmail.com
              </div>

              <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-[11px] text-white/50 space-y-1">
                <div className="flex gap-1.5">
                  <span className="text-brand-pink">•</span>
                  <span><strong>Enterprise Recruits:</strong> Secure on-spot placement avenues.</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="text-brand-pink">•</span>
                  <span><strong>Product Spotlights:</strong> Pitch exclusive toolkits to teams.</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowPitchModal(false)}
                className="flex-1 liquid-glass rounded-xl py-2.5 text-xs text-center font-medium text-white/75 hover:bg-white/5 transition-all"
              >
                Inquiry Later
              </button>
              <a
                href="mailto:shebuildsch@gmail.com?subject=Sponsorship%20Inquiry%20-%20SheBuilds%20Chennai%20Hack%203.0"
                className="flex-1 bg-white hover:bg-gray-100 text-black py-2.5 rounded-xl text-xs font-black text-center flex items-center justify-center gap-1.5 transition-all outline-none"
              >
                Launch Mail
                <Send className="h-3 w-3" />
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
