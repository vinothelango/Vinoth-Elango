import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About me', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact me', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#111114] via-[#0d0d10] to-[#070709] border-t border-neutral-800/80 pt-16 pb-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-b from-orange-500/10 to-transparent rounded-full blur-2xl pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center relative z-10"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          id="footer-brand-logo"
          className="flex items-center gap-2.5 mb-6 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#fd6f00] via-[#ff8826] to-[#ffaa60] flex items-center justify-center shadow-[0_0_15px_rgba(253,111,0,0.4)] group-hover:scale-105 transition-transform">
            <span className="text-black font-black text-sm tracking-tighter">VE</span>
          </div>
          <span className="bg-gradient-to-r from-[#fd6f00] via-[#ff8826] to-[#ffaa60] bg-clip-text text-transparent font-black text-2xl tracking-wider uppercase group-hover:scale-105 transition-transform">
            VINOTH ELANGO
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#fd6f00] to-amber-400 shadow-[0_0_8px_#fd6f00]"></span>
        </a>

        {/* Navigation links */}
        <nav className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 mb-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-neutral-400 hover:text-white font-medium transition-colors hover:text-[#fd6f00]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social Icons with Gradients */}
        <div className="flex items-center gap-3 mb-8">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            id="footer-github-link"
            className="w-10 h-10 rounded-full border border-neutral-700/80 bg-gradient-to-b from-neutral-800 to-neutral-900 hover:from-[#fd6f00] hover:to-[#ea6200] hover:border-[#fd6f00] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(253,111,0,0.5)] hover:scale-105"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            id="footer-linkedin-link"
            className="w-10 h-10 rounded-full border border-neutral-700/80 bg-gradient-to-b from-neutral-800 to-neutral-900 hover:from-[#fd6f00] hover:to-[#ea6200] hover:border-[#fd6f00] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(253,111,0,0.5)] hover:scale-105"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            id="footer-email-icon-link"
            className="w-10 h-10 rounded-full border border-neutral-700/80 bg-gradient-to-b from-neutral-800 to-neutral-900 hover:from-[#fd6f00] hover:to-[#ea6200] hover:border-[#fd6f00] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(253,111,0,0.5)] hover:scale-105"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Direct Contact Row with gradient pill backdrop */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-neutral-400 mb-10 pb-8 border-b border-neutral-800/80 w-full max-w-xl">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center gap-2 hover:text-[#fd6f00] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#fd6f00]" />
            <span>{PERSONAL_INFO.email}</span>
          </a>

          <div className="hidden sm:block text-neutral-700">•</div>

          <a
            href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-2 hover:text-[#fd6f00] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#fd6f00]" />
            <span>{PERSONAL_INFO.phone}</span>
          </a>
        </div>

        {/* Bottom Copyright and Credit */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-6xl text-xs text-neutral-500 gap-4">
          <p>
            Designed for <span className="text-neutral-300">{PERSONAL_INFO.name}</span> — {PERSONAL_INFO.title}
          </p>

          <button
            onClick={scrollToTop}
            id="scroll-to-top-btn"
            className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full bg-neutral-800 group-hover:bg-[#fd6f00] text-neutral-300 group-hover:text-white flex items-center justify-center transition-all">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </motion.div>
    </footer>
  );
};
