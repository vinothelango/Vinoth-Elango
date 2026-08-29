import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AboutMe } from './components/AboutMe';
import { Portfolio } from './components/Portfolio';
import { ContactMe } from './components/ContactMe';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { FloatingWidget } from './components/FloatingWidget';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#121113] via-[#0f0e11] to-[#0c0c0e] text-neutral-200 relative overflow-x-hidden">
      {/* Background Grid Model Pattern */}
      <div className="fixed inset-0 bg-grid-model pointer-events-none z-0 opacity-40"></div>
      <div className="fixed inset-0 bg-grid-model-dense pointer-events-none z-0 opacity-20"></div>

      {/* Site-wide Ambient Gradient Orbs and Mesh */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-orange-500/10 via-amber-600/5 to-transparent rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed top-1/3 -right-40 w-[600px] h-[600px] bg-gradient-to-l from-orange-500/10 via-orange-600/5 to-transparent rounded-full blur-[160px] pointer-events-none z-0"></div>
      <div className="fixed bottom-1/4 -left-40 w-[600px] h-[600px] bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent rounded-full blur-[160px] pointer-events-none z-0"></div>

      {/* Decorative Geometric Flanks matching the reference mockup layout */}
      <div className="fixed inset-y-0 left-0 w-8 md:w-16 lg:w-24 pointer-events-none z-0 opacity-25 hidden sm:block">
        <div className="w-full h-full bg-gradient-to-r from-orange-600/35 via-orange-500/10 to-transparent transform -skew-x-12 origin-top-left"></div>
      </div>
      <div className="fixed inset-y-0 right-0 w-8 md:w-16 lg:w-24 pointer-events-none z-0 opacity-25 hidden sm:block">
        <div className="w-full h-full bg-gradient-to-l from-orange-600/35 via-orange-500/10 to-transparent transform skew-x-12 origin-top-right"></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10">
        {/* Navigation Bar */}
        <Navbar onHireMeClick={scrollToContact} />

        {/* Hero Section */}
        <Hero
          onHireMeClick={scrollToContact}
          onDownloadCvClick={() => setIsResumeModalOpen(true)}
        />

        {/* Services Section */}
        <Services />

        {/* About Me Section & Skill Gauges */}
        <AboutMe onDownloadCvClick={() => setIsResumeModalOpen(true)} />

        {/* Portfolio Section */}
        <Portfolio />

        {/* Contact Me Section */}
        <ContactMe />

        {/* Footer Section */}
        <Footer />
      </div>

      {/* Floating Action Quick Contact Widget */}
      <FloatingWidget
        onHireMeClick={scrollToContact}
        onDownloadCvClick={() => setIsResumeModalOpen(true)}
      />

      {/* Modals */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}

