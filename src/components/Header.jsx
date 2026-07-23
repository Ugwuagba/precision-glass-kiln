import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Menu, X, Shield, Sparkles, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/precisionData';

export default function Header({ onOpenQuote, onOpenVideo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0b1016]/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3' : 'bg-gradient-to-b from-[#0b1016]/95 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand & Kiln Tagline Badge */}
          <a href="#top" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-[#40caf1] to-[#1e3a8a] flex items-center justify-center text-slate-950 font-bold text-lg shadow-lg group-hover:scale-105 transition-transform duration-300">
              P
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display-heading font-extrabold text-white text-lg tracking-wider uppercase group-hover:text-[#40caf1] transition-colors">
                  PRECISION GLASS
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase tracking-widest font-mono bg-white/10 text-[#40caf1] rounded-xs border border-[#40caf1]/30">
                  {companyInfo.established} · Stevens Point
                </span>
              </div>
              <p className="text-xs text-slate-400 font-serif italic tracking-wide">
                {companyInfo.tagline}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="text-slate-300 hover:text-[#40caf1] transition-colors tracking-wider uppercase text-xs">
              Services
            </a>
            <a href="#promise" className="text-slate-300 hover:text-[#40caf1] transition-colors tracking-wider uppercase text-xs flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-[#40caf1]" />
              The Promise
            </a>
            <a href="#calculator" className="text-slate-300 hover:text-[#40caf1] transition-colors tracking-wider uppercase text-xs flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#f46624]" />
              Spec Estimator
            </a>
            <a href="#about" className="text-slate-300 hover:text-[#40caf1] transition-colors tracking-wider uppercase text-xs">
              About
            </a>
            <a href="#awards" className="text-slate-300 hover:text-[#40caf1] transition-colors tracking-wider uppercase text-xs">
              Awards
            </a>
            <a href="#contact" className="text-slate-300 hover:text-[#40caf1] transition-colors tracking-wider uppercase text-xs">
              Contact
            </a>
          </nav>

          {/* Quick Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-200 hover:text-[#40caf1] px-3 py-2 rounded-xs border border-white/10 hover:border-[#40caf1]/40 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#40caf1]" />
              <span>{companyInfo.phone}</span>
            </a>

            <button
              onClick={onOpenQuote}
              className="relative group overflow-hidden px-4 py-2 bg-gradient-to-r from-[#40caf1] to-[#0284c7] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xs shadow-lg hover:shadow-[#40caf1]/25 transition-all"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Request Quote
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-md bg-white/5 border border-white/10"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0b1016]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4 text-sm font-medium tracking-wider uppercase">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-slate-200 hover:text-[#40caf1] py-2 border-b border-white/5"
            >
              Our Services
            </a>
            <a 
              href="#promise" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-slate-200 hover:text-[#40caf1] py-2 border-b border-white/5 flex items-center justify-between"
            >
              <span>The Precision Promise</span>
              <span className="text-xs font-mono text-[#40caf1]">01 / 02 / 03</span>
            </a>
            <a 
              href="#calculator" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-slate-200 hover:text-[#40caf1] py-2 border-b border-white/5"
            >
              Custom Spec Estimator
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-slate-200 hover:text-[#40caf1] py-2 border-b border-white/5"
            >
              About Turzinski Family
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-slate-200 hover:text-[#40caf1] py-2 border-b border-white/5"
            >
              Contact Us
            </a>
          </div>

          <div className="pt-4 space-y-3">
            <a 
              href={`tel:${companyInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 text-sm font-bold text-white bg-white/10 py-3 rounded-xs border border-white/20"
            >
              <Phone className="w-4 h-4 text-[#40caf1]" />
              Call {companyInfo.phone}
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenQuote(); }}
              className="w-full py-3 bg-[#40caf1] text-slate-950 font-bold text-sm uppercase tracking-wider rounded-xs text-center"
            >
              Get Instant Custom Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
