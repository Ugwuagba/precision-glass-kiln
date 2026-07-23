import React, { useState, useEffect } from 'react';
import { companyInfo } from '../data/precisionData';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactForm({ prefilledSubject, onCloseModal }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: prefilledSubject || '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setFormData(prev => ({ ...prev, subject: prefilledSubject }));
    }
  }, [prefilledSubject]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="contact" className="py-24 bg-[#0b1016] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Information & Location Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#40caf1] flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4" />
                <span>Get In Touch</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold font-display-heading text-white tracking-tight">
                Let's Start a Conversation
              </h2>
              <p className="text-slate-400 text-sm font-serif italic">
                Whether you need a custom shower door, replacement window, or commercial glass repair, our master glaziers are here to assist.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <a
                href={`tel:${companyInfo.phone}`}
                className="glass-panel p-5 rounded-xs border border-white/10 flex items-center gap-4 group hover:border-[#40caf1]/40 transition-all block"
              >
                <div className="w-12 h-12 rounded-xs bg-[#40caf1]/10 border border-[#40caf1]/30 flex items-center justify-center text-[#40caf1] group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Direct Phone Line</div>
                  <div className="text-lg font-bold text-white group-hover:text-[#40caf1] transition-colors">{companyInfo.phone}</div>
                </div>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="glass-panel p-5 rounded-xs border border-white/10 flex items-center gap-4 group hover:border-[#40caf1]/40 transition-all block"
              >
                <div className="w-12 h-12 rounded-xs bg-[#f46624]/10 border border-[#f46624]/30 flex items-center justify-center text-[#f46624] group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Email Inquiry</div>
                  <div className="text-base font-semibold text-white group-hover:text-[#40caf1] transition-colors">{companyInfo.email}</div>
                </div>
              </a>

              <div className="glass-panel p-5 rounded-xs border border-white/10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xs bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 shrink-0">
                  <MapPin className="w-6 h-6 text-[#40caf1]" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Showroom & Workshop</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{companyInfo.address}</div>
                  <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#f46624]" />
                    <span>{companyInfo.hours}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Exact Word-for-Word Form */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-xs border border-white/15 shadow-2xl relative">
            
            {submitted ? (
              <div className="py-12 text-center space-y-6 animate-in fade-in duration-500">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#40caf1]/20 border border-[#40caf1] flex items-center justify-center text-[#40caf1]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-display-heading text-white">Message Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you, <span className="text-[#40caf1] font-semibold">{formData.name}</span>. A master glazier from Precision Glass & Door will review your inquiry and contact you shortly.
                  </p>
                </div>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                  className="px-6 py-2.5 bg-white/10 hover:bg-white text-white hover:text-slate-950 text-xs font-mono uppercase tracking-wider rounded-xs transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="border-b border-white/10 pb-4">
                  <h3 className="text-xl font-bold font-display-heading text-white">Send Us a Message</h3>
                  <p className="text-xs text-slate-400">Fill out the fields below and our team will respond within 24 business hours.</p>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-slate-300 block">
                    Name <span className="text-[#f46624]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080d13] border border-white/15 focus:border-[#40caf1] focus:outline-none rounded-xs text-white text-sm transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-slate-300 block">
                    Email Address <span className="text-[#f46624]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080d13] border border-white/15 focus:border-[#40caf1] focus:outline-none rounded-xs text-white text-sm transition-colors"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-mono uppercase tracking-wider text-slate-300 block">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080d13] border border-white/15 focus:border-[#40caf1] focus:outline-none rounded-xs text-white text-sm transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-slate-300 block">
                    Message <span className="text-[#f46624]">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080d13] border border-white/15 focus:border-[#40caf1] focus:outline-none rounded-xs text-white text-sm transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#40caf1] via-[#0284c7] to-[#0369a1] text-slate-950 font-bold text-sm uppercase tracking-widest rounded-xs shadow-lg hover:shadow-[#40caf1]/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
