import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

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
    { name: 'About me', href: '#about', id: 'about' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Contact me', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gradient-to-b from-[#16151a]/95 via-[#111114]/90 to-[#0e0e11]/85 backdrop-blur-md border-b border-neutral-800/80 py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          id="brand-logo"
          className="flex items-center gap-1.5 group focus:outline-none"
        >
          <span className="bg-gradient-to-r from-[#fd6f00] via-[#ff8826] to-[#ffaa60] bg-clip-text text-transparent font-black text-xl tracking-wider uppercase group-hover:scale-105 transition-transform duration-200">
            VINOTH
          </span>
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#fd6f00] to-amber-400 animate-pulse shadow-[0_0_8px_#fd6f00]"></span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              id={`nav-link-${link.id}`}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 relative py-1 ${
                activeSection === link.id
                  ? 'text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#fd6f00] to-[#ff9933] rounded-full shadow-[0_0_8px_rgba(253,111,0,0.6)]"></span>
              )}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            id="nav-hire-me-btn"
            onClick={onHireMeClick}
            className="bg-gradient-to-r from-[#fd6f00] via-[#ff7811] to-[#ea6200] hover:from-[#ea6200] hover:to-[#d65600] text-white px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 shadow-md shadow-orange-950/50 hover:shadow-[0_4px_20px_rgba(253,111,0,0.4)] active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-90" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          id="mobile-menu-toggle-btn"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-300 hover:text-white rounded-lg bg-neutral-800/60 border border-neutral-700/60 focus:outline-none"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gradient-to-b from-[#18181c]/98 via-[#131316]/98 to-[#0e0e11]/98 backdrop-blur-xl border-b border-neutral-800 px-6 py-5 shadow-2xl transition-all">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-nav-link-${link.id}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium py-1.5 transition-colors ${
                  activeSection === link.id
                    ? 'text-[#fd6f00] font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 border-t border-neutral-800">
              <button
                id="mobile-hire-me-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onHireMeClick();
                }}
                className="w-full bg-gradient-to-r from-[#fd6f00] via-[#ff7811] to-[#ea6200] text-white py-2.5 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-950/40"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
