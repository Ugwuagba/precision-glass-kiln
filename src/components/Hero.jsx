import React from 'react';
import { Play, ShieldCheck, Award, ArrowDown, ChevronRight, Phone } from 'lucide-react';
import { companyInfo } from '../data/precisionData';

export default function Hero({ onOpenVideo, onOpenQuote }) {
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 kiln-hero-bg kiln-grid-pattern overflow-hidden">
      
      {/* Subtle Background Radial Highlights */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1016] via-transparent to-transparent z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy - Kiln Aesthetic Typography */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#40caf1] animate-ping" />
              <span className="text-xs uppercase font-mono tracking-widest text-[#40caf1] font-semibold">
                {companyInfo.established} · Stevens Point, Wisconsin
              </span>
            </div>

            {/* Main Word-for-Word Headlines */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-display-heading text-white tracking-tight leading-none">
                {companyInfo.welcomeHeader}
              </h1>
              <p className="text-2xl sm:text-4xl font-serif italic text-[#40caf1] font-normal tracking-wide">
                "{companyInfo.tagline}"
              </p>
            </div>

            {/* Word-for-Word Welcome Paragraph */}
            <p className="text-slate-300 text-base sm:text-xl font-sans max-w-2xl leading-relaxed">
              {companyInfo.welcomeParagraph}
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenQuote}
                className="group px-7 py-4 bg-gradient-to-r from-[#40caf1] via-[#0284c7] to-[#0369a1] text-slate-950 font-bold text-sm uppercase tracking-widest rounded-xs shadow-xl shadow-[#40caf1]/15 hover:shadow-[#40caf1]/35 hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                <span>Request Custom Quote</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#services"
                className="px-7 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm uppercase tracking-widest rounded-xs border border-white/15 hover:border-white/30 backdrop-blur-sm transition-all flex items-center gap-2"
              >
                <span>Explore Services</span>
                <ArrowDown className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Key Trust Stats - Kiln Minimalist Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div>
                <div className="text-2xl sm:text-3xl font-display-heading font-bold text-white">25+</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider font-mono">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display-heading font-bold text-white">100+</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider font-mono">Combined Years</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display-heading font-bold text-[#40caf1]">10</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider font-mono">Master Glaziers</div>
              </div>
            </div>

          </div>

          {/* Right Video Showcase Card - Styled like Kiln Ceramic Vessel Preview */}
          <div className="lg:col-span-5">
            <div className="relative group rounded-xs p-1 glass-panel glass-refraction shadow-2xl border border-white/15">
              
              {/* Card Image Cover with Play Overlay */}
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-slate-900">
                <img 
                  src="https://precisionglasswi.com/wp-content/uploads/2018/03/Home-Slide-2-hero.jpg" 
                  alt="Precision Glass Showroom & Custom Installation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1016] via-slate-950/40 to-transparent" />

                {/* Video Play Button Trigger */}
                <button
                  onClick={onOpenVideo}
                  className="absolute inset-0 flex flex-col items-center justify-center group/btn"
                  aria-label="Play Precision Glass & Door Commercial Video"
                >
                  <div className="w-20 h-20 rounded-full bg-[#40caf1] text-slate-950 flex items-center justify-center shadow-2xl group-hover/btn:scale-110 group-hover/btn:bg-white transition-all duration-300">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                  <span className="mt-4 text-xs font-mono uppercase tracking-widest text-white font-semibold bg-slate-950/80 px-3 py-1 rounded-full border border-white/20">
                    Watch Official Video
                  </span>
                </button>

                {/* Floating Award Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300 font-mono bg-slate-950/85 backdrop-blur-md p-3 rounded-xs border border-white/10">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#f46624]" />
                    <span>Best of Portage County Winner</span>
                  </div>
                  <span className="text-[#40caf1] font-bold">2020 - 2022</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
