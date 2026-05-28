import React, { useEffect, useRef, useState } from 'react';
import { Globe, ArrowRight, Instagram, Linkedin, MessageCircle } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onRegisterClick: () => void;
}

export default function Hero({ onExploreClick, onRegisterClick }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const isFirstPlayRef = useRef<boolean>(true);

  // Custom JS interpolation based animation for initial fade-in only
  const animateOpacity = (targetOpacity: number, duration: number) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    const video = videoRef.current;
    if (!video) return;

    const currentOpacity = parseFloat(video.style.opacity || "0");
    const startTime = performance.now();

    const step = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const newOpacity = currentOpacity + (targetOpacity - currentOpacity) * progress;
      video.style.opacity = newOpacity.toString();

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(step);
      } else {
        animationFrameRef.current = null;
      }
    };

    animationFrameRef.current = requestAnimationFrame(step);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    // First time plays fully. When 0.15s left, jump/seek to duration - 3.0 and loop
    if (isFirstPlayRef.current) {
      if (video.currentTime >= video.duration - 0.15) {
        isFirstPlayRef.current = false;
        video.currentTime = video.duration - 3.0;
        video.play().catch((err) => console.log("Video replay prevented:", err));
      }
    } else {
      // From second time onwards, loop the last 3 seconds seamlessly without any fade effect
      if (video.currentTime >= video.duration - 0.15) {
        video.currentTime = video.duration - 3.0;
        video.play().catch((err) => console.log("Video loop prevented:", err));
      }
    }
  };

  const handleCanPlay = () => {
    const video = videoRef.current;
    if (video && parseFloat(video.style.opacity || "0") === 0) {
      animateOpacity(1, 500); // Gentle 500ms fade-in on initial play
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.style.opacity = "0";
      video.play()
        .then(() => {
          animateOpacity(1, 500);
        })
        .catch((err) => {
          console.log("Autoplay blocked or waiting for user interaction:", err);
        });
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-between">
      {/* Background Video with custom translate crop */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
        className="absolute inset-0 w-full h-full object-cover translate-y-[17%] pointer-events-none select-none z-0 transition-opacity duration-300"
        muted
        autoPlay
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onCanPlay={handleCanPlay}
      />

      {/* Ambient dark vignette for overlaying */}
      <div className="absolute inset-y-0 inset-x-0 bg-gradient-to-t from-black via-black/45 to-black/85 pointer-events-none z-1" />
      <div className="absolute inset-x-0 inset-y-0 bg-radial-gradient from-transparent via-transparent to-black pointer-events-none z-1" />

      {/* Navigation Bar Centered Layout */}
      <header className="relative z-20 px-6 py-6 w-full">
        <div id="nav-container" className="liquid-glass rounded-full px-8 py-3.5 flex items-center justify-center gap-12 max-w-4xl mx-auto backdrop-blur-md">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 text-white hover:opacity-95 transition-opacity focus:outline-none focus:ring-1 focus:ring-brand-pink/60 rounded-lg py-1" id="nav-logo">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-80"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-pink"></span>
            </span>
            <span className="font-extrabold text-base tracking-widest uppercase font-sans">
              SheBuilds <span className="text-brand-pink font-semibold tracking-normal lowercase">chennai</span>
            </span>
          </a>

          {/* Navigation Links centered */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={onExploreClick} className="text-white/80 hover:text-brand-pink transition-colors text-[10px] font-bold uppercase tracking-widest focus:outline-none cursor-pointer" id="nav-link-about">
              About & Synergy
            </button>
            <a href="#phases" className="text-white/80 hover:text-brand-pink transition-colors text-[10px] font-bold uppercase tracking-widest focus:outline-none" id="nav-link-phases">
              Journey & Phases
            </a>
            <a href="#prizes" className="text-white/80 hover:text-brand-pink transition-colors text-[10px] font-bold uppercase tracking-widest focus:outline-none" id="nav-link-prizes">
              Prizes & Pathways
            </a>
            <a href="#sponsors" className="text-white/80 hover:text-brand-pink transition-colors text-[10px] font-bold uppercase tracking-widest focus:outline-none" id="nav-link-sponsors">
              Elite Partners
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Content Area */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 py-12 text-center max-w-5xl mx-auto">
        
        {/* Cinematic Title & Pulse visual */}
        <h1 
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white font-black tracking-tight select-none uppercase font-sans text-shadow-lg leading-tight"
          id="hero-heading"
        >
          SheBuilds <span className="text-gradient-pink text-shadow animate-pulse">Chennai</span>
        </h1>
        
        {/* Core Subtitles with Hackathon detail */}
        <div className="max-w-3xl space-y-4 mt-4 mb-10">
          <p className="text-xl md:text-3.5xl font-extrabold text-white tracking-tight uppercase leading-relaxed text-shadow">
            Code & Challenge 3.0
          </p>
          <p className="text-[#e2c5ff]/80 text-xs md:text-sm tracking-[0.25em] uppercase font-bold text-gradient-pink">
            National Women-Only Hackathon
          </p>
        </div>

        {/* CTA "Register Divas" container */}
        <div className="pt-2">
          <button
            onClick={onRegisterClick}
            className="group relative overflow-hidden bg-gradient-to-r from-brand-pink to-[#b21eff] text-white px-10 py-5 rounded-full text-sm font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(141,8,190,0.3)] hover:shadow-[0_0_40px_rgba(141,8,190,0.6)] transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 z-10 cursor-pointer"
            id="btn-register-divas"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              Register Divas
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#b21eff] to-brand-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </main>

      {/* Social Network & Floating Anchors */}
      <footer className="relative z-10 flex flex-col items-center gap-4 pb-12">
        <div className="flex justify-center gap-5">
          {/* WhatsApp */}
          <a
            href="https://chat.whatsapp.com/G55bC0Y37Ea381r9j1sF99" 
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full text-white/70 hover:text-green-400 hover:bg-green-500/10 hover:border-green-400/40 transition-all focus:outline-none focus:ring-1 focus:ring-green-400 flex items-center justify-center h-12 w-12 group"
            aria-label="WhatsApp Group"
            id="social-link-whatsapp"
          >
            <MessageCircle className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
          </a>
          
          {/* Instagram */}
          <a
            href="https://instagram.com/shebuilds_chennai"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full text-white/70 hover:text-brand-pink hover:bg-brand-pink/10 hover:border-brand-pink/40 transition-all focus:outline-none focus:ring-1 focus:ring-brand-pink flex items-center justify-center h-12 w-12 group"
            aria-label="Instagram Page"
            id="social-link-instagram"
          >
            <Instagram className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
          </a>
          
          {/* LinkedIn */}
          <a
            href="https://linkedin.com/company/shebuilds"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full text-white/70 hover:text-blue-400 hover:bg-blue-500/10 hover:border-blue-400/40 transition-all focus:outline-none focus:ring-1 focus:ring-blue-400 flex items-center justify-center h-12 w-12 group"
            aria-label="LinkedIn Page"
            id="social-link-linkedin"
          >
            <Linkedin className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </footer>
    </div>
  );
}
