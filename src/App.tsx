import { useState, useTransition } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Hero from './components/Hero';
import About from './components/About';
import Phases from './components/Phases';
import Prizes from './components/Prizes';
import Sponsors from './components/Sponsors';
const cyberGirlImg = "/src/assets/images/vr_cyber_girl_1779995362758.png";
import { 
  X, 
  ArrowUpRight, 
  Mail, 
  Globe, 
  Linkedin, 
  Instagram, 
  ChevronUp, 
  Info,
  Calendar,
  Users
} from 'lucide-react';

export default function App() {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Scroll Progress tracking for visual travel timeline
  const { scrollYProgress } = useScroll();
  
  // Create coordinates and scale outputs for the scroll-linked progress line
  const progressLineHeight = useTransform(scrollYProgress, [0, 0.95], ["0%", "100%"]);
  
  const handleExploreClick = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openRegisterModal = () => {
    setShowRegisterModal(true);
  };

  const handleUnstopRedirect = () => {
    window.open('https://unstop.com', '_blank', 'noopener,noreferrer');
    setShowRegisterModal(false);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#030008] text-white selection:bg-brand-pink/30 selection:text-white relative overflow-x-hidden min-h-screen">
      {/* Background cyber grid overlay */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-40 z-0" />
      
      {/* Global Scroll-responsive Visual Travel Line */}
      <div className="fixed left-4 md:left-8 top-0 bottom-0 w-1 z-40 hidden sm:block pointer-events-none">
        {/* Track */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-white/5" />
        {/* Fill */}
        <motion.div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-brand-pink-light via-brand-pink to-brand-pink-light shadow-[0_0_12px_rgba(141,8,190,0.8)]"
          style={{ height: progressLineHeight }}
        />
        {/* Pulse Node traveler */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-white border-2 border-brand-pink shadow-[0_0_15px_#8d08be]"
          style={{ 
            top: progressLineHeight, 
            translateY: "-50%",
          }}
        >
          <span className="absolute inset-0 rounded-full bg-brand-pink/40 animate-ping scale-150" />
        </motion.div>
      </div>

      <div className="relative z-10">
        {/* 1. Hero Landing - Cinematic Background video & custom fade system */}
        <Hero 
          onExploreClick={handleExploreClick} 
          onRegisterClick={openRegisterModal} 
        />

        {/* 2. About SheBuilds & Host Partner */}
        <About onRegisterClick={openRegisterModal} />

        {/* 3. Phases Structure, SDG Themes, Evaluation Metrics, and Agenda Schedule */}
        <Phases onRegisterClick={openRegisterModal} />

        {/* 5. Indian ₹30,000+ Prize Cash, side perks, post hackathon pathways */}
        <Prizes onRegisterClick={openRegisterModal} />

        {/* 6. Sponsors grid & sliding infinite loop logos carousel of community partners */}
        <Sponsors />
      </div>

      {/* 7. Footer containing Social Network and Collaborator links */}
      <footer className="bg-[#05010a] py-16 border-t border-white/5 relative overflow-hidden z-10">
        {/* Glow behind girl */}
        <div className="absolute left-1/2 bottom-0 w-[350px] h-[350px] bg-brand-pink/10 rounded-full filter blur-[100px] pointer-events-none -translate-x-1/2 z-0" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
          
          {/* Main Footer Graphic and Notes Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-white/5">
            
            {/* Left Notes Column (Spans 4) */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-brand-pink font-bold">
                  ⚡ Community Initiative
                </span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  Empowering Female Creators
                </h4>
                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  SheBuilds operates as a grassroots national network, enabling women to launch high-tier software careers, work alongside elite guides, and design prototypes that address critical development problems.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-brand-pink font-bold">
                  🏢 Host Venue Privileges
                </span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  State-of-the-art Infrastructure
                </h4>
                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  Proudly organized at Rajalakshmi Engineering College campus, Chennai. Providing elite laboratory cabins, computing systems, high-speed servers, and meals entirely free to shortlisted applicants.
                </p>
              </div>
            </div>

            {/* Middle Graphic Avatar with moving overlay loop on VR glass (Spans 4) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
              
              <div className="relative w-64 h-64 flex items-center justify-center overflow-hidden rounded-full border border-brand-pink/20 hover:border-brand-pink/55 transition-all duration-300 bg-black">
                <img 
                  src={cyberGirlImg}
                  alt="Futuristic Creative Builder Avatar with VR Goggles"
                  className="w-full h-full object-cover select-none pointer-events-none filter brightness-90 saturate-[0.8]"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid glowing digital VR glass ticker panel */}
                <div className="absolute top-[38%] left-1/2 -translate-x-1/2 w-[70%] h-7 bg-brand-pink border border-white/10 rounded-md backdrop-blur-sm flex items-center justify-center overflow-hidden shadow-[0_0_12px_rgba(141,8,190,0.85)] z-20">
                  <div className="w-full whitespace-nowrap text-[8px] font-mono text-white font-black tracking-widest animate-[infinite-scroll_15s_linear_infinite] px-1 flex gap-2 uppercase select-none">
                    <span>Built by her, backed by boldness • Register now • Built by her, backed by boldness • Register now •</span>
                  </div>
                </div>
              </div>

              {/* Little quote block */}
              <div className="mt-4">
                <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-white font-mono animate-pulse">
                  🤖 Cybernetic Vision 2026
                </span>
              </div>
            </div>

            {/* Right Notes Column (Spans 4) */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-brand-pink font-bold">
                  🚀 Ecosystem Integration
                </span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  Sustained Development Path
                </h4>
                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  We believe innovation should persist past the deadline. Our coalition assists teams in securing technical design copyrights, compiling research papers, and connecting with venture seed funds.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-brand-pink font-bold">
                  🌍 Subcontinent Reach
                </span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  Active Tech Cohorts
                </h4>
                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  Join a dynamic matrix of thousands of active code builders, designers, and systems architects driving the fastest-growing women-in-tech initiative in India.
                </p>
              </div>
            </div>

          </div>

          {/* Sub-Footer Brand & Social links & Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 items-start pt-6">
            
            {/* Quick Summary segment (Spans 5) */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                SheBuilds <span className="text-brand-pink font-bold lowercase">chennai</span>
              </span>
              <p className="text-white/40 text-xs leading-relaxed max-w-sm font-sans">
                Supporting non-profitable initiatives to host national-level women-in-tech hackathons, empowering builders to create patents, research publications, and startups.
              </p>
              
              {/* Core Social contacts links */}
              <div className="pt-2 flex items-center gap-3">
                <a 
                  href="mailto:shebuildsch@gmail.com" 
                  className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-pink/15 hover:text-brand-pink border border-white/10 transition-all text-white/70"
                  aria-label="Email Host"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a 
                  href="https://linkedin.com/company/shebuilds" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-pink/15 hover:text-brand-pink border border-white/10 transition-all text-white/70"
                  aria-label="LinkedIn Account"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a 
                  href="https://instagram.com/shebuilds_chennai" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-pink/15 hover:text-brand-pink border border-white/10 transition-all text-white/70"
                  aria-label="Instagram Account"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a 
                  href="https://shebuildsecosystem.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-pink/15 hover:text-brand-pink border border-white/10 transition-all text-white/70"
                  aria-label="Official Website"
                >
                  <Globe className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Navigation links (Spans 4) */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-left">
              <div>
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 mb-4 font-bold">Portal Navigation</h4>
                <ul className="space-y-2 text-xs font-sans">
                  <li><a href="#" className="text-white/60 hover:text-brand-pink transition-colors">Home Base</a></li>
                  <li><a href="#about" className="text-white/60 hover:text-brand-pink transition-colors">About Us</a></li>
                  <li><a href="#phases" className="text-white/60 hover:text-brand-pink transition-colors">Journey Road</a></li>
                  <li><a href="#prizes" className="text-white/60 hover:text-brand-pink transition-colors">Pathways</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 mb-4 font-bold">Direct Channels</h4>
                <ul className="space-y-2 text-xs font-sans">
                  <li><a href="#sponsors" className="text-white/60 hover:text-brand-pink transition-colors">Elite Sponsors</a></li>
                  <li><button onClick={openRegisterModal} className="text-white/60 hover:text-brand-pink transition-colors text-left cursor-pointer">Registration Help</button></li>
                  <li><a href="mailto:shebuildsch@gmail.com" className="text-white/60 hover:text-brand-pink transition-colors">Partner Collaborate</a></li>
                </ul>
              </div>
            </div>

            {/* Countdown Banner (Spans 3) */}
            <div className="lg:col-span-3 space-y-4 text-left">
              <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 font-bold">National Close</h4>
              <p className="text-xs text-white/50 leading-relaxed font-sans">
                Admissions close nationwide, locking standard team rosters on the Unstop panel.
              </p>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between font-mono">
                <span className="text-[10px] text-brand-pink uppercase tracking-widest font-bold animate-pulse">Closing on:</span>
                <span className="text-[10px] font-bold text-white uppercase">June 30, 2026</span>
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic footer copyright rail */}
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 z-10 relative">
          <span className="font-sans">
            © 2026 SheBuilds Chennai. Organized in collaboration with Intellexa REC. All Rights Reserved.
          </span>
          <button 
            onClick={handleScrollToTop}
            className="h-8 pr-3 pl-3 rounded-full bg-white/5 flex items-center gap-1 hover:bg-brand-pink/15 hover:text-brand-pink transition-all border border-white/10 focus:outline-none cursor-pointer font-sans"
            title="Scroll to Top"
          >
            Back to Top
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>
      </footer>

      {/* 8. Registration Modal for Unstop Redirect */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
          <div className="liquid-glass-premium border-brand-pink/30 rounded-3xl max-w-lg w-full p-8 md:p-10 relative shadow-2xl overflow-hidden neon-glow-pink">
            
            {/* Top Close Button */}
            <button
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-6 right-6 text-white/60 hover:text-white hover:bg-white/5 rounded-full p-2 transition-colors focus:outline-none"
              aria-label="Close dialogue"
              id="modal-close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Heading */}
            <div className="text-center mb-6">
              <span className="text-[10px] font-mono tracking-widest uppercase text-brand-pink bg-brand-pink/10 px-3 py-1.5 border border-brand-pink/30 rounded-full inline-block mb-3">
                Unstop Registration Gate
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                SheBuilds Chennai Hack 3.0
              </h3>
            </div>

            {/* Quick check details */}
            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <Users className="h-5 w-5 text-brand-pink shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-semibold text-white mb-0.5">Participation Requirements</h4>
                  <p className="text-white/60 leading-relaxed">
                    Exclusively open to female tech innovators, developers, students and professionals aged 18+. Standard team compositions of 2 to 3 members.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                <Calendar className="h-5 w-5 text-brand-pink shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-semibold text-white mb-0.5">Offline Venue Location</h4>
                  <p className="text-white/60 leading-relaxed">
                    The Grand Finale occurs in-person at Rajalakshmi Engineering College campus, Thandalam, Chennai, Tamil Nadu on August 1-2, 2026.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
                <Info className="h-5 w-5 text-brand-pink shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-semibold text-white mb-0.5 font-sans">Redirecting to Unstop</h4>
                  <p className="text-white/60 leading-relaxed">
                    By clicking continue, you will be redirected to the official Unstop portal to complete the registration, team locking, and problem theme choices.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowRegisterModal(false)}
                className="flex-1 liquid-glass rounded-xl py-3 text-sm text-center font-medium text-white hover:bg-white/5 transition-all text-white/80"
                id="modal-cancel-btn"
              >
                Go Back
              </button>
              <button
                onClick={handleUnstopRedirect}
                className="flex-1 bg-white hover:bg-gray-100 text-black py-3 rounded-xl text-sm font-bold text-center flex items-center justify-center gap-1.5 transition-all outline-none focus:ring-2 focus:ring-brand-pink active:scale-95 cursor-pointer"
                id="modal-proceed-btn"
              >
                Proceed to Unstop
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

