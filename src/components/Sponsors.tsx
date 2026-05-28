import { useState } from 'react';
import { Star, MessageSquare, ArrowRight, ShieldCheck, Mail, Send } from 'lucide-react';
import { communityPartners } from '../data';

// We map out our sponsors to exclude REC and Intellexa from this section 
// since they are already honored as core organizing partners in the Hero and Synergy sections.
const titleSponsors = [
  { name: 'HappyFox', logoText: '🦊 HappyFox' },
  { name: 'Balsamiq', logoText: '✏️ Balsamiq' }
];

const poweredBySponsors = [
  { name: 'ElevenLabs', logoText: '🗣️ ElevenLabs' },
  { name: 'Notion', logoText: '📓 Notion' }
];

const coPoweredSponsors = [
  { name: '.xyz', logoText: '🌐 .xyz' },
  { name: 'Mastra', logoText: '🧠 Mastra' },
  { name: 'Mako IT Lab', logoText: '⚡ Mako IT Lab' },
  { name: 'Wyntrix', logoText: '🛰️ Wyntrix' },
  { name: 'Interview Cake', logoText: '🍰 Interview Cake' },
  { name: 'Interview Buddy', logoText: '🤝 Interview Buddy' },
  { name: 'Navan', logoText: '💼 Navan' },
  { name: 'Yuniq', logoText: '🦄 Yuniq' }
];

export default function Sponsors() {
  const [showPitchModal, setShowPitchModal] = useState(false);

  // Divide community partners into row 1 and row 2 for police lineTicker
  const midPoint = Math.ceil(communityPartners.length / 2);
  const row1Partners = [...communityPartners.slice(0, midPoint), ...communityPartners.slice(0, midPoint), ...communityPartners.slice(0, midPoint)];
  const row2Partners = [...communityPartners.slice(midPoint), ...communityPartners.slice(midPoint), ...communityPartners.slice(midPoint)];

  return (
    <section id="sponsors" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-brand-pink/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute left-10 bottom-1/4 w-[300px] h-[300px] bg-purple-900/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] text-brand-pink font-extrabold border border-brand-pink/30 bg-brand-pink/15 rounded-full px-5 py-1.5 inline-block mb-4 font-mono">
            Supporters & Networks
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none uppercase font-sans">
            Elite <span className="text-gradient-pink font-sans">Sponsors</span>
          </h2>
          <p className="text-white/60 text-sm mt-4">
            We are proud to collaborate with global brands and platforms supporting diversity in tech, code architecture, and software innovation.
          </p>
        </div>

        {/* Dynamic Sponsor Levels / Logo Sections */}
        <div className="space-y-16 mb-24 max-w-5xl mx-auto">
          
          {/* Group 1: Title Sponsors */}
          <div className="text-center">
            <span className="text-[9px] uppercase tracking-[0.25em] text-brand-pink font-bold block mb-6 font-mono">
              ★ Title Sponsors ★
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {titleSponsors.map((sop, idx) => (
                <div 
                  key={idx}
                  className="liquid-glass border-brand-pink/20 rounded-3xl p-8 hover:border-brand-pink/40 hover:bg-white/[0.03] transition-all duration-300 group flex items-center justify-center h-28 cursor-pointer relative overflow-hidden text-center neon-glow-pink"
                >
                  <div className="relative z-10 text-white font-black text-2xl tracking-widest font-sans uppercase group-hover:scale-105 transition-transform">
                    {sop.logoText}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group 2: Powered By Sponsors */}
          <div className="text-center">
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/50 font-bold block mb-6 font-mono">
              ✦ Powered-By Partners ✦
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {poweredBySponsors.map((sop, idx) => (
                <div 
                  key={idx}
                  className="liquid-glass rounded-3xl p-6 hover:border-brand-pink/30 hover:bg-white/[0.03] transition-all duration-300 group flex items-center justify-center h-24 cursor-pointer relative overflow-hidden text-center"
                >
                  <div className="relative z-10 text-white/90 font-extrabold text-xl tracking-wider font-sans uppercase group-hover:scale-105 transition-transform">
                    {sop.logoText}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group 3: Co-Powered & Gold Sponsors */}
          <div className="text-center">
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/40 block mb-6 font-mono">
              • Co-Powered & Gold Sponsors •
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {coPoweredSponsors.map((sop, idx) => (
                <div 
                  key={idx}
                  className="liquid-glass rounded-2xl p-4 hover:border-white/20 transition-all duration-200 flex items-center justify-center h-16 text-center cursor-pointer group"
                >
                  <span className="text-xs md:text-sm text-white/60 font-black tracking-widest uppercase font-mono group-hover:text-white transition-colors">
                    {sop.logoText}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Call to Action: Become a Sponsor box with stunning glows */}
        <div className="mb-24 max-w-4xl mx-auto">
          <div className="relative liquid-glass rounded-3xl p-8 md:p-10 hover:border-brand-pink/40 border-2 border-brand-pink/20 transition-all duration-300 overflow-hidden neon-glow-pink">
            <div className="absolute right-0 top-0 p-8 text-brand-pink/5 pointer-events-none select-none">
              <Star className="w-44 h-44 transform translate-x-12 -translate-y-12" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div className="space-y-3 flex-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-brand-pink/20 border border-brand-pink/40 rounded-full text-[9px] text-white uppercase font-bold tracking-widest">
                  💼 Alliance Prospectus
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase leading-none font-sans">
                  Become a <span className="text-brand-pink font-sans">Sponsor</span>
                </h3>
                <p className="text-white/75 text-xs max-w-xl leading-relaxed">
                  Join our elite coalition. Empower female developers, showcase your enterprise APIs/SDKs, recruit high-tier applicants, and gain peerless visibility among national builder communities.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  onClick={() => setShowPitchModal(true)}
                  className="group bg-white hover:bg-gray-100 text-[10px] text-black font-extrabold uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 flex items-center gap-2 cursor-pointer"
                >
                  Get Pitch Deck
                  <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                </button>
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
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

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
          <div className="liquid-glass border-brand-pink/30 rounded-3xl max-w-md w-full p-8 relative shadow-2xl overflow-hidden neon-glow-pink">
            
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
