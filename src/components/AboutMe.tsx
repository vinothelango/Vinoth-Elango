import React from 'react';
import { motion } from 'motion/react';
import { Download, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SkillGauges } from './SkillGauges';

interface AboutMeProps {
  onDownloadCvClick: () => void;
}

export const AboutMe: React.FC<AboutMeProps> = ({ onDownloadCvClick }) => {
  return (
    <section id="about" className="py-20 bg-[#111113] relative overflow-hidden">
      {/* Subtle ambient gradient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent tracking-tight mb-3">
            About Me
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Webflow Developer & Front-End Developer for SaaS, B2B, and Fintech Companies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Arched Portrait Photo with Gradient Border */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 sm:w-72 md:w-80 h-[380px] sm:h-[420px] rounded-t-full rounded-b-3xl bg-gradient-to-b from-[#222226] via-[#1a1a1d] to-[#121214] border border-orange-500/30 p-2.5 shadow-[0_10px_35px_rgba(0,0,0,0.7)] overflow-hidden group">
              {/* Subtle inner background glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-orange-500/15 pointer-events-none z-10"></div>

              {/* Masked Portrait Photo */}
              <div className="w-full h-full rounded-t-full rounded-b-2xl overflow-hidden bg-neutral-900">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt="Vinoth Elango - About Me"
                  className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-[#1c1c20] to-[#151518] border border-neutral-700/80 rounded-xl p-3 shadow-xl z-20 backdrop-blur-md flex items-center justify-between"
              >
                <div>
                  <div className="text-xs text-neutral-400">Current Role</div>
                  <div className="text-sm font-bold text-white">Hypergrow</div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-gradient-to-r from-orange-500/25 to-amber-500/20 text-[#fd6f00] border border-orange-500/40">
                  Webflow Dev
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Detailed Craft & Background Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">
              Bridging the gap between Figma design and pixel-perfect production code.
            </h3>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-4">
              I am a Webflow Developer and Front-End Developer specialising in building modern, responsive, and high-performance websites for SaaS, B2B, Fintech, and business platforms.
            </p>

            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              I transform Figma designs into pixel-perfect, responsive and production-ready websites using Webflow, HTML, CSS, and JavaScript. My experience includes architecting scalable Webflow CMS collections, engineering interactive sections and calculators, creating fluid animations, integrating third-party tools like Zoho Forms and HubSpot, and conducting Core Web Vitals performance tuning.
            </p>

            {/* Core Pillars with Gradient Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                { title: 'Pixel-Perfect Implementation', desc: 'Accurate Figma-to-Webflow execution' },
                { title: 'Responsive Breakpoints', desc: 'Flawless desktop, tablet & mobile UX' },
                { title: 'Dynamic CMS Architecture', desc: 'Custom collections & scalable filtering' },
                { title: 'Speed & SEO Optimisation', desc: '90+ PageSpeed & search visibility' },
              ].map((pillar, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-gradient-to-b from-[#1e1e22] to-[#151517] border border-neutral-800/90 hover:border-orange-500/40 transition-colors"
                >
                  <CheckCircle className="w-4 h-4 text-[#fd6f00] shrink-0 mt-0.5" />
                  <div className="text-xs text-neutral-300">
                    <strong className="text-white block font-semibold">{pillar.title}</strong>
                    {pillar.desc}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Action button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <button
                id="about-download-cv-btn"
                onClick={onDownloadCvClick}
                className="bg-gradient-to-r from-[#fd6f00] via-[#ff7811] to-[#ea6200] hover:from-[#ea6200] hover:to-[#d65600] text-white px-7 py-3 rounded-md font-medium text-sm transition-all duration-200 shadow-md shadow-orange-950/40 hover:shadow-[0_4px_20px_rgba(253,111,0,0.35)] active:scale-95 inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* 5 Radial Circular Skill Gauges matching the screenshot */}
        <SkillGauges />
      </div>
    </section>
  );
};
