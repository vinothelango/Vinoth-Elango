import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Sparkles, Send } from 'lucide-react';

interface NavbarProps {
  onHireMeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onHireMeClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 flex justify-center pointer-events-none">
      <motion.div
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto w-full max-w-5xl rounded-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#151518]/90 backdrop-blur-xl border border-neutral-700/80 shadow-[0_15px_35px_rgba(0,0,0,0.8)] py-2.5 px-4 sm:px-6'
            : 'bg-[#18181c]/80 backdrop-blur-lg border border-neutral-800/80 shadow-[0_10px_30px_rgba(0,0,0,0.6)] py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            id="brand-logo"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#fd6f00] via-[#ff8826] to-[#ffaa60] flex items-center justify-center shadow-[0_0_12px_rgba(253,111,0,0.4)] group-hover:scale-105 transition-transform">
              <span className="text-black font-black text-xs tracking-tighter">VE</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-sm sm:text-base tracking-wide flex items-center gap-1">
                Vinoth
                <span className="w-1.5 h-1.5 rounded-full bg-[#fd6f00] animate-pulse"></span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.id}`}
                href={link.href}
                className={`text-xs sm:text-sm font-medium transition-colors duration-200 relative py-1 ${
                  activeSection === link.id
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activePillIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#fd6f00] to-[#ff8826] rounded-full shadow-[0_0_8px_rgba(253,111,0,0.8)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action Button - Pill Style like Codifi */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="nav-hire-me-btn"
              onClick={onHireMeClick}
              className="bg-gradient-to-r from-[#ff5a1f] via-[#fd6f00] to-[#ea6200] hover:from-[#ea6200] hover:to-[#ff5a1f] text-white px-5 sm:px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_18px_rgba(253,111,0,0.45)] hover:shadow-[0_6px_25px_rgba(253,111,0,0.6)] hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>CONTACT US</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button
            id="mobile-menu-toggle-btn"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-neutral-300 hover:text-white rounded-full bg-neutral-800/80 border border-neutral-700/60 focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu within Pill */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden pt-4 mt-3 border-t border-neutral-800/90"
            >
              <div className="flex flex-col gap-2 pb-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    id={`mobile-nav-link-${link.id}`}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium py-1.5 px-3 rounded-lg transition-colors ${
                      activeSection === link.id
                        ? 'text-[#fd6f00] bg-orange-500/10 font-semibold'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-800/50'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-2">
                  <button
                    id="mobile-hire-me-btn"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onHireMeClick();
                    }}
                    className="w-full bg-gradient-to-r from-[#ff5a1f] via-[#fd6f00] to-[#ea6200] text-white py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-orange-950/40"
                  >
                    <span>CONTACT US</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

