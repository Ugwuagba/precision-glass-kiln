import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

export default function ServiceDetailModal({ service, onClose, onOpenQuote }) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl glass-panel rounded-xs overflow-hidden border border-white/20 shadow-2xl max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/90 shrink-0">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#40caf1] bg-[#40caf1]/10 px-2 py-0.5 rounded-xs">
              {service.tag}
            </span>
            <h3 className="text-xl font-bold font-display-heading text-white mt-1">
              {service.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-xs hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="relative aspect-[16/9] rounded-xs overflow-hidden bg-slate-900 border border-white/10">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold text-[#f46624] font-serif italic">
              {service.headline}
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Key Capabilities */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
              Key Service Features
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {service.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 rounded-xs bg-white/5 border border-white/10 text-xs text-white">
                  <Check className="w-4 h-4 text-[#40caf1] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 bg-slate-950 border-t border-white/10 flex items-center justify-between gap-4 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-mono uppercase text-slate-400 hover:text-white transition-colors"
          >
            Close Window
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenQuote(service.title);
            }}
            className="px-6 py-2.5 bg-gradient-to-r from-[#40caf1] to-[#0284c7] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xs hover:shadow-lg hover:shadow-[#40caf1]/20 transition-all flex items-center gap-1.5"
          >
            <span>Request Quote For This Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
