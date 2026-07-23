import React, { useState } from 'react';
import { services } from '../data/precisionData';
import { Check, ArrowUpRight, Sparkles, SlidersHorizontal } from 'lucide-react';

export default function ServicesGrid({ onSelectService, onOpenQuote }) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(s => s.category === activeTab);

  return (
    <section id="services" className="py-24 bg-[#0b1016] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#40caf1] mb-2">
              Our Comprehensive Offerings
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-display-heading text-white tracking-tight">
              Our Services
            </h2>
            <p className="text-slate-400 text-sm font-serif italic mt-1">
              Hand-crafted glass solutions tailored to residential, commercial, and auto requirements.
            </p>
          </div>

          {/* Kiln Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'residential', label: 'Residential & Doors' },
              { id: 'commercial', label: 'Commercial Glass' },
              { id: 'specialty', label: 'Specialty & Auto' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-xs transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#40caf1] text-slate-950 font-bold shadow-lg shadow-[#40caf1]/20'
                    : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 9 Services Grid (Kiln Catalogue Layout) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="glass-panel glass-panel-hover rounded-xs overflow-hidden group flex flex-col justify-between"
            >
              <div>
                {/* Image Showcase with Tag */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1620] via-transparent to-transparent" />
                  
                  {/* Category Tag */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest bg-slate-950/80 text-[#40caf1] rounded-xs border border-[#40caf1]/30 backdrop-blur-md">
                    {service.tag}
                  </span>

                  <span className="absolute bottom-3 right-3 text-xs font-mono text-slate-400">
                    0{index + 1} / 09
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold font-display-heading text-white group-hover:text-[#40caf1] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#f46624] tracking-wide">
                    {service.headline}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights List */}
                  <div className="pt-2 space-y-1.5 border-t border-white/5">
                    {service.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                        <Check className="w-3.5 h-3.5 text-[#40caf1] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 border-t border-white/5 mt-4 flex items-center justify-between gap-4">
                <button
                  onClick={() => onSelectService(service)}
                  className="text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white flex items-center gap-1 group/link"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform text-[#40caf1]" />
                </button>

                <button
                  onClick={() => onOpenQuote(service.title)}
                  className="px-3 py-1.5 bg-white/10 hover:bg-[#40caf1] hover:text-slate-950 text-white text-xs font-mono uppercase tracking-wider rounded-xs transition-all"
                >
                  Quote
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
