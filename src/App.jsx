import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PrecisionPromise from './components/PrecisionPromise';
import ServicesGrid from './components/ServicesGrid';
import GlassCalculator from './components/GlassCalculator';
import AboutSection from './components/AboutSection';
import AwardsSection from './components/AwardsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import ServiceDetailModal from './components/ServiceDetailModal';

export default function App() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [quoteSubject, setQuoteSubject] = useState('');

  const handleOpenQuote = (subject = '') => {
    if (subject) {
      setQuoteSubject(`Quote Inquiry: ${subject}`);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1016] text-[#cbd5e1] font-sans antialiased selection:bg-[#40caf1] selection:text-[#0b1016]">
      {/* Header Bar */}
      <Header 
        onOpenQuote={() => handleOpenQuote('General Inquiry')}
        onOpenVideo={() => setVideoModalOpen(true)}
      />

      {/* Hero Section with Live Video Trigger */}
      <Hero 
        onOpenVideo={() => setVideoModalOpen(true)}
        onOpenQuote={() => handleOpenQuote('Custom Glass Project')}
      />

      {/* Kiln 01 / 02 / 03 Lifetime Promise */}
      <PrecisionPromise 
        onOpenQuote={() => handleOpenQuote('Precision Promise Consultation')}
      />

      {/* Filterable Services Grid */}
      <ServicesGrid 
        onSelectService={(service) => setSelectedService(service)}
        onOpenQuote={(title) => handleOpenQuote(title)}
      />

      {/* Interactive Glass Visualizer & Calculator */}
      <GlassCalculator 
        onOpenQuote={(specDetails) => handleOpenQuote(specDetails)}
      />

      {/* About Turzinski Family */}
      <AboutSection />

      {/* Awards & Recognition */}
      <AwardsSection />

      {/* Contact Form with Word-for-Word Fields */}
      <ContactForm 
        prefilledSubject={quoteSubject}
      />

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <VideoModal 
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />

      <ServiceDetailModal 
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenQuote={(title) => handleOpenQuote(title)}
      />
    </div>
  );
}
