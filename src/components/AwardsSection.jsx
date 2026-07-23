import React from 'react';
import { awards } from '../data/precisionData';
import { Award, Trophy, Star, ShieldCheck } from 'lucide-react';

export default function AwardsSection() {
  return (
    <section id="awards" className="py-20 bg-[#0e1620] relative border-t border-white/10 kiln-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-[#f46624] flex items-center justify-center gap-1.5">
            <Trophy className="w-4 h-4" />
            <span>Recognized Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display-heading text-white tracking-tight">
            Awards & Recognition
          </h2>
          <p className="text-slate-400 text-sm font-serif italic">
            Honored by our community for outstanding service, quality craftsmanship, and customer satisfaction.
          </p>
        </div>

        {/* Awards Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, idx) => (
            <div 
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-xs border border-white/10 text-center space-y-4 relative group"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-[#f46624]/20 to-[#40caf1]/20 border border-white/15 flex items-center justify-center text-[#f46624] group-hover:scale-110 transition-transform">
                <Star className="w-7 h-7 fill-current" />
              </div>

              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-[#40caf1]/10 text-[#40caf1] rounded-xs border border-[#40caf1]/30">
                  {award.year}
                </span>
                <h3 className="text-lg font-bold font-display-heading text-white mt-2">
                  {award.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-sans">
                  {award.category}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 text-[11px] font-mono text-slate-500 uppercase">
                {award.badge}
              </div>
            </div>
          ))}
        </div>

        {/* Energy Star Dealer Ribbon */}
        <div className="mt-12 glass-panel p-6 rounded-xs border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xs bg-[#0284c7]/20 border border-[#0284c7]/40 flex items-center justify-center text-[#40caf1]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-white uppercase tracking-wider">Authorized Energy Star Certified Dealer</div>
              <div className="text-xs text-slate-400 font-serif italic">Featuring Pella, Minnkota, and ProVia Vinyl Windows & Doors</div>
            </div>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 bg-white/10 hover:bg-white text-white text-xs font-mono uppercase tracking-wider rounded-xs hover:text-slate-950 transition-colors shrink-0"
          >
            Inquire Window Upgrades
          </a>
        </div>

      </div>
    </section>
  );
}
