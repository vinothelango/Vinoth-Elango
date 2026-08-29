import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, FileText, Mail, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onHireMeClick: () => void;
  onDownloadCvClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onHireMeClick, onDownloadCvClick }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Ambient gradient glow spots */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute top-1/4 right-10 w-96 h-96 bg-gradient-to-br from-orange-500/20 via-[#fd6f00]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
        className="absolute -top-20 left-1/4 w-80 h-80 bg-gradient-to-tr from-amber-600/15 via-orange-600/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-wrap items-center gap-2 mb-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fd6f00] animate-ping"></span>
                <span>Any Type of Custom Website Available</span>
              </div>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-neutral-400 font-medium text-base md:text-lg mb-1 tracking-wide"
            >
              Hi I am
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-2"
            >
              {PERSONAL_INFO.name}
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-gradient-to-r from-[#fd6f00] via-[#ff8826] to-[#ffaa60] bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.15] mb-4"
            >
              Webflow & Front-End Developer
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl mb-6"
            >
              <strong className="text-white font-semibold">Any type of custom website available:</strong> Custom-tailored solutions for{' '}
              <span className="text-white font-medium">SaaS</span>,{' '}
              <span className="text-white font-medium">E-Commerce</span>,{' '}
              <span className="text-white font-medium">B2B</span>,{' '}
              <span className="text-white font-medium">Fintech</span>,{' '}
              <span className="text-white font-medium">Portfolios</span>, and{' '}
              <span className="text-white font-medium">CMS-driven</span> business platforms.
            </motion.p>

            {/* Social Icons with subtle gradients */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center gap-3 mb-8"
            >
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noreferrer"
                id="hero-github-link"
                className="w-10 h-10 rounded-full border border-neutral-700/80 bg-gradient-to-b from-neutral-800 to-neutral-900 hover:from-[#fd6f00] hover:to-[#ea6200] hover:border-[#fd6f00] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(253,111,0,0.5)] hover:scale-105"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                id="hero-linkedin-link"
                className="w-10 h-10 rounded-full border border-neutral-700/80 bg-gradient-to-b from-neutral-800 to-neutral-900 hover:from-[#fd6f00] hover:to-[#ea6200] hover:border-[#fd6f00] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(253,111,0,0.5)] hover:scale-105"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.email}
                id="hero-email-link"
                className="w-10 h-10 rounded-full border border-neutral-700/80 bg-gradient-to-b from-neutral-800 to-neutral-900 hover:from-[#fd6f00] hover:to-[#ea6200] hover:border-[#fd6f00] text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(253,111,0,0.5)] hover:scale-105"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <button
                id="hero-hire-me-btn"
                onClick={onHireMeClick}
                className="bg-gradient-to-r from-[#fd6f00] via-[#ff7811] to-[#ea6200] hover:from-[#ea6200] hover:to-[#d65600] text-white px-7 py-3 rounded-md font-medium text-sm transition-all duration-200 shadow-lg shadow-orange-950/50 hover:shadow-[0_4px_25px_rgba(253,111,0,0.4)] active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-download-cv-btn"
                onClick={onDownloadCvClick}
                className="bg-gradient-to-b from-neutral-800/80 to-neutral-900/90 border border-neutral-700/90 hover:border-orange-500/50 hover:bg-neutral-800 text-neutral-200 hover:text-white px-7 py-3 rounded-md font-medium text-sm transition-all duration-200 active:scale-95 flex items-center gap-2 cursor-pointer shadow-md"
              >
                <FileText className="w-4 h-4 text-orange-400" />
                <span>Download CV</span>
              </button>
            </motion.div>

            {/* Stats Frame Bar with Gradient Card */}
            <motion.div
              id="hero-stats-card"
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="w-full max-w-lg bg-gradient-to-b from-[#1e1e22] to-[#141416] border border-neutral-800/90 rounded-xl p-4 sm:p-5 shadow-2xl backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-orange-500/10 rounded-full blur-xl pointer-events-none"></div>
              <div className="grid grid-cols-3 divide-x divide-neutral-800 text-center relative z-10">
                <div className="px-2 sm:px-4">
                  <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#fd6f00] to-amber-400 bg-clip-text text-transparent mb-0.5">
                    {PERSONAL_INFO.experienceCount}
                  </div>
                  <div className="text-xs text-neutral-400 font-medium">
                    Experiences
                  </div>
                </div>

                <div className="px-2 sm:px-4">
                  <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#fd6f00] to-amber-400 bg-clip-text text-transparent mb-0.5">
                    {PERSONAL_INFO.projectsCount}
                  </div>
                  <div className="text-xs text-neutral-400 font-medium">
                    Project done
                  </div>
                </div>

                <div className="px-2 sm:px-4">
                  <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#fd6f00] to-amber-400 bg-clip-text text-transparent mb-0.5">
                    {PERSONAL_INFO.clientSatisfaction}
                  </div>
                  <div className="text-xs text-neutral-400 font-medium">
                    Happy Clients
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Hero Image Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square max-w-full">
              {/* Outer glowing gradient rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#fd6f00]/30 via-orange-500/10 to-amber-400/20 blur-xl scale-105 pointer-events-none"></div>
              <div className="absolute inset-0 rounded-full border border-orange-500/30 scale-110 pointer-events-none"></div>

              {/* Main portrait capsule */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#222226] via-[#161619] to-[#0d0d0f] p-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-neutral-800">
                {/* Circular image mask */}
                <div className="w-full h-full rounded-full overflow-hidden bg-[#18181b] relative flex items-center justify-center">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt="Vinoth Elango - Webflow & Front-End Developer"
                    className="w-full h-full object-cover object-top filter contrast-105 transition-all duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle inner dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </div>

              {/* Floating micro-badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -bottom-2 -left-2 bg-gradient-to-r from-[#1c1c20] to-[#161618] border border-orange-500/30 px-4 py-2 rounded-lg shadow-2xl flex items-center gap-2 z-20"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"></span>
                <span className="text-xs font-semibold text-neutral-200">
                  Open for Projects
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

