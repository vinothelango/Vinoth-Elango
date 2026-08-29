import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  Mail,
  FileText,
  Send,
  Phone,
  X,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FloatingWidgetProps {
  onHireMeClick: () => void;
  onDownloadCvClick: () => void;
}

export const FloatingWidget: React.FC<FloatingWidgetProps> = ({
  onHireMeClick,
  onDownloadCvClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi Vinoth, I saw your portfolio and would like to discuss a custom website project.`
    );
    window.open(`https://wa.me/919384273515?text=${message}`, '_blank');
  };

  const handleEmail = () => {
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=Project%20Inquiry%20-%20Custom%20Website`;
  };

  const handleContactForm = () => {
    onHireMeClick();
    setIsOpen(false);
  };

  const handleResume = () => {
    onDownloadCvClick();
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-none">
      {/* Expanded Quick Action Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mb-3 w-72 sm:w-80 bg-gradient-to-b from-[#1e1e23] via-[#17171a] to-[#121214] border border-neutral-700/80 rounded-2xl p-4 shadow-[0_15px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl relative overflow-hidden"
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none"></div>

            {/* Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-800/80">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"></div>
                <div>
                  <h4 className="text-white text-xs font-bold tracking-wide uppercase">
                    Available for Work
                  </h4>
                  <p className="text-[11px] text-neutral-400">
                    Any type of custom website
                  </p>
                </div>
              </div>
              <button
                type="button"
                id="floating-close-menu-btn"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close menu"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Action Buttons List */}
            <div className="space-y-2">
              {/* WhatsApp / Chat */}
              <button
                type="button"
                id="floating-whatsapp-btn"
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#1f1f24]/80 hover:bg-emerald-950/40 border border-neutral-800/90 hover:border-emerald-500/50 text-neutral-200 hover:text-white transition-all group cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      WhatsApp Chat
                    </div>
                    <div className="text-[10px] text-neutral-400 font-mono">
                      +91 93842 73515
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-emerald-400 transition-colors" />
              </button>

              {/* Hire Me / Direct Contact Form */}
              <button
                type="button"
                id="floating-hire-form-btn"
                onClick={handleContactForm}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#1f1f24]/80 hover:bg-orange-950/40 border border-neutral-800/90 hover:border-orange-500/50 text-neutral-200 hover:text-white transition-all group cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#fd6f00]/20 to-[#ea6200]/20 border border-orange-500/30 flex items-center justify-center text-[#fd6f00] group-hover:scale-105 transition-transform">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-[#fd6f00] transition-colors">
                      Send Project Details
                    </div>
                    <div className="text-[10px] text-neutral-400">
                      Submit inquiry form
                    </div>
                  </div>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#fd6f00] transition-colors" />
              </button>

              {/* Email Direct */}
              <button
                type="button"
                id="floating-email-direct-btn"
                onClick={handleEmail}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#1f1f24]/80 hover:bg-neutral-800/80 border border-neutral-800/90 hover:border-neutral-700 text-neutral-200 hover:text-white transition-all group cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">
                      Direct Email
                    </div>
                    <div className="text-[10px] text-neutral-400 font-mono truncate max-w-[140px]">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
              </button>

              {/* Download CV */}
              <button
                type="button"
                id="floating-resume-view-btn"
                onClick={handleResume}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#1f1f24]/80 hover:bg-neutral-800/80 border border-neutral-800/90 hover:border-neutral-700 text-neutral-200 hover:text-white transition-all group cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">
                      View Resume / CV
                    </div>
                    <div className="text-[10px] text-neutral-400">
                      Experience & Qualifications
                    </div>
                  </div>
                </div>
                <FileText className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        id="floating-action-main-btn"
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto bg-gradient-to-r from-[#fd6f00] via-[#ea6200] to-[#fd6f00] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-[0_8px_30px_rgba(253,111,0,0.45)] hover:shadow-[0_12px_40px_rgba(253,111,0,0.6)] border border-orange-400/40 flex items-center gap-2.5 cursor-pointer transition-all duration-300"
        title="Quick Project Inquiry & Contact"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white"></span>
        </div>
        <span className="text-sm font-bold tracking-wide">
          {isOpen ? 'Close' : "Let's Talk"}
        </span>
      </motion.button>
    </div>
  );
};
