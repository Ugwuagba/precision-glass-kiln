import React from 'react';
import { X, Play } from 'lucide-react';
import { companyInfo } from '../data/precisionData';

export default function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl glass-panel rounded-xs overflow-hidden border border-white/20 shadow-2xl">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/90">
          <div className="flex items-center gap-2">
            <Play className="w-4 h-4 text-[#40caf1]" />
            <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Precision Glass & Door Official Commercial
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-xs hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video bg-black flex items-center justify-center">
          <video
            controls
            autoPlay
            className="w-full h-full"
            src={companyInfo.commercialVideoUrl}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 text-xs text-slate-400 font-mono text-center border-t border-white/10">
          Precision Glass & Door, LLC · 3101 Post Road, Stevens Point, WI 54481 · Call 715-344-8525
        </div>

      </div>
    </div>
  );
}
