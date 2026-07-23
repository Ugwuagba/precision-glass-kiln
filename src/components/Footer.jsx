import React from 'react';
import { companyInfo, services } from '../data/precisionData';
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#070b0f] text-slate-400 border-t border-white/10 pt-16 pb-12 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xs bg-[#40caf1] text-slate-950 font-bold text-lg flex items-center justify-center">
                P
              </div>
              <div>
                <div className="font-display-heading font-bold text-white text-lg tracking-wider">
                  {companyInfo.name}
                </div>
                <p className="text-xs font-serif italic text-[#40caf1]">
                  "{companyInfo.tagline}"
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {companyInfo.welcomeParagraph}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://www.facebook.com/precisionglasswi/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xs bg-white/5 hover:bg-[#40caf1] hover:text-slate-950 border border-white/10 flex items-center justify-center transition-colors text-white"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Services Links */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Our Services
            </div>
            <ul className="space-y-2 text-xs">
              {services.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#40caf1] transition-colors">
                    {s.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialty Glass Links */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Specialty Products
            </div>
            <ul className="space-y-2 text-xs">
              {services.slice(5).map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#40caf1] transition-colors">
                    {s.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="space-y-3 text-xs">
            <div className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Stevens Point Showroom
            </div>
            <div className="space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#40caf1] shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#40caf1] shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="hover:text-white">{companyInfo.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#f46624] shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-white">{companyInfo.email}</a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Attribution - Word for Word */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} {companyInfo.name}. All Rights Reserved.
          </div>
          <div>
            Developed & Designed By <a href="http://search360media.com/" target="_blank" rel="noopener noreferrer" className="text-[#40caf1] hover:underline">Search360 LLC</a>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white text-slate-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
