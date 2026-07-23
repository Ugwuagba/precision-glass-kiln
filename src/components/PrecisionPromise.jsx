import React from 'react';
import { precisionPromise, companyInfo } from '../data/precisionData';
import { Shield, Sparkles, CheckCircle2 } from 'lucide-react';

export default function PrecisionPromise({ onOpenQuote }) {
  return (
    <section id="promise" className="py-24 bg-[#0e1620] relative kiln-grid-pattern border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#40caf1]">
            <Shield className="w-4 h-4" />
            <span>Craftsmanship Guarantee</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display-heading text-white tracking-tight">
            The Precision Promise
          </h2>
          <p className="text-xl font-serif italic text-slate-300">
            A glass installation should outlast the trends and withstand daily life.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed font-sans">
            With over 100 years combined experience across 10 certified glaziers, the Turzinski family guarantees unmatched safety, thermal efficiency, and flawless aesthetic execution on every project.
          </p>
        </div>

        {/* 3 Numbered Cards (Kiln 01, 02, 03 Layout) */}
        <div className="grid md:grid-cols-3 gap-8">
          {precisionPromise.map((item) => (
            <div 
              key={item.number}
              className="glass-panel glass-panel-hover p-8 rounded-xs relative group flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Large Kiln Monospace Number */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-4xl sm:text-5xl font-bold text-[#40caf1]/40 group-hover:text-[#40caf1] transition-colors">
                    {item.number}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-slate-600 group-hover:text-[#40caf1] transition-colors" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-display-heading text-white group-hover:text-[#40caf1] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-[#f46624] tracking-wider uppercase">
                    {item.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.detail}
                </p>

              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center text-xs text-slate-400 font-mono">
                <span>Precision Standard · 100% Guaranteed</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 glass-panel p-8 rounded-xs border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white font-display-heading">Ready for your custom glass project?</h4>
            <p className="text-xs text-slate-400">Speak directly with our master glaziers at 3101 Post Road, Stevens Point or get an instant quote online.</p>
          </div>
          <button
            onClick={onOpenQuote}
            className="px-6 py-3 bg-[#40caf1] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xs hover:bg-white transition-colors shrink-0"
          >
            Get Free Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
