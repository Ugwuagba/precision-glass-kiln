import React from 'react';
import { companyInfo, awards, communityPartners } from '../data/precisionData';
import { Users, Award, MapPin, Heart, Clock, Phone, Mail } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0b1016] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Family Story Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-2 rounded-xs border border-white/15 shadow-2xl relative">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80" 
                  alt="Turzinski Family Master Glaziers"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1016] via-transparent to-transparent" />
                
                {/* Floating Heritage Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-slate-950/85 backdrop-blur-md text-xs font-mono text-[#40caf1] rounded-xs border border-white/10 uppercase tracking-widest">
                  Family Owned & Operated · {companyInfo.established}
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 bg-slate-950/90 backdrop-blur-md rounded-xs border border-white/10">
                  <div className="text-sm font-bold text-white font-display-heading">Don & Nicole Turzinski</div>
                  <div className="text-xs text-slate-400 font-serif italic">Founders & Master Craftsmen</div>
                </div>
              </div>
            </div>

            {/* Quick Contact & Address Box */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-xs border border-white/10 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#40caf1] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Showroom Address</div>
                  <div className="text-xs font-semibold text-white mt-0.5">{companyInfo.address}</div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xs border border-white/10 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#f46624] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Business Hours</div>
                  <div className="text-xs font-semibold text-white mt-0.5">{companyInfo.hours}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Exact Word-for-Word About Story */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[#40caf1]">
                Heritage & Excellence
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold font-display-heading text-white tracking-tight">
                About Us
              </h2>
            </div>

            {/* Exact Word-for-Word Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed border-l-2 border-[#40caf1] pl-6 py-2">
              "{companyInfo.aboutParagraph}"
            </p>

            {/* Key Team Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
              <div>
                <div className="text-3xl font-display-heading font-bold text-white">25+</div>
                <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-display-heading font-bold text-[#40caf1]">10</div>
                <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Glaziers & Installers</div>
              </div>
              <div>
                <div className="text-3xl font-display-heading font-bold text-[#f46624]">100+</div>
                <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Combined Industry Yrs</div>
              </div>
            </div>

            {/* Community Involvement */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-wider">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Proud Community Partners</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {communityPartners.map((partner, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-xs text-xs font-mono text-slate-300"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
