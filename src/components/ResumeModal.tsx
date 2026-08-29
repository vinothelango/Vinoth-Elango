import React, { useRef } from 'react';
import { X, Printer, Mail, Phone, Linkedin, MapPin, Briefcase, GraduationCap, Code2, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, LANGUAGES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="bg-gradient-to-b from-[#1c1c20] via-[#161619] to-[#121214] border border-neutral-800/90 w-full max-w-3xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col max-h-[92vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Action Bar */}
        <div className="p-4 sm:p-5 border-b border-neutral-800 bg-gradient-to-r from-[#17171b] via-[#141417] to-[#111114] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#fd6f00] to-amber-400 shadow-[0_0_8px_#fd6f00]"></div>
            <h3 className="text-white font-bold text-base sm:text-lg">
              {PERSONAL_INFO.name} — Curriculum Vitae
            </h3>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handlePrint}
              id="print-resume-btn"
              className="px-3.5 py-1.5 rounded-md bg-gradient-to-r from-[#fd6f00] to-[#ea6200] hover:from-[#ea6200] hover:to-[#d65600] text-white text-xs sm:text-sm font-medium transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-950/40"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              id="close-resume-modal-btn"
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg bg-neutral-800/80 hover:bg-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body (Exact Match to CV PDF) */}
        <div
          ref={resumeRef}
          className="p-6 sm:p-8 overflow-y-auto space-y-6 text-neutral-300 print:bg-white print:text-black print:p-0"
        >
          {/* Header */}
          <div className="border-b border-neutral-800/80 pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent tracking-tight mb-1">
              {PERSONAL_INFO.name.toUpperCase()}
            </h1>
            <p className="text-[#fd6f00] font-semibold text-base mb-3">
              Front End Developer (Webflow)
            </p>
            <div className="flex flex-wrap gap-y-1.5 gap-x-4 text-xs text-neutral-400">
              <a href="tel:9384273515" className="flex items-center gap-1 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#fd6f00]" />
                93842 73515
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#fd6f00]" />
                {PERSONAL_INFO.email}
              </a>
              <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                <Linkedin className="w-3.5 h-3.5 text-[#fd6f00]" />
                linkedin.com/in/vinoth-elango07
              </a>
              <a href={PERSONAL_INFO.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                <ExternalLink className="w-3.5 h-3.5 text-[#fd6f00]" />
                vinothelango.netlify.app
              </a>
            </div>
            <div className="flex items-center gap-1 text-xs text-neutral-400 mt-2">
              <MapPin className="w-3.5 h-3.5 text-[#fd6f00] shrink-0" />
              <span>5/67, Amman Kovil Street, Kamanaickenpalayam, Palladam TK, Tirupur DT</span>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#fd6f00] mb-2">
              Summary
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#fd6f00] mb-3">
              Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCES.map((exp, idx) => (
                <div key={idx} className="bg-gradient-to-b from-[#1c1c20] to-[#141416] p-4 rounded-xl border border-neutral-800/80">
                  <div className="flex flex-wrap items-center justify-between mb-1.5">
                    <h3 className="text-sm font-bold text-white">
                      {exp.role} <span className="text-[#fd6f00]">— {exp.company}</span>
                    </h3>
                    <span className="text-xs text-neutral-400 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-300 mt-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#fd6f00] font-bold mt-0.5">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#fd6f00] mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="bg-gradient-to-b from-[#1c1c20] to-[#141416] p-3.5 rounded-xl border border-neutral-800/80 flex flex-wrap items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-white">{edu.degree}</h3>
                    <p className="text-xs text-neutral-400">{edu.institution}, {edu.location}</p>
                  </div>
                  <span className="text-xs text-neutral-400 font-medium mt-1 sm:mt-0">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#fd6f00] mb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Webflow Development',
                'CMS Collection Setup',
                'Webflow Interactions',
                'Figma to Webflow Conversion',
                'HubSpot Integration',
                'HTML',
                'JavaScript',
                'CSS',
                'React',
                'GitHub',
                'Visual Studio',
                'Node.js',
                'Express.js',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded bg-neutral-800/80 text-neutral-200 text-xs border border-neutral-700/60 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Projects from CV */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#fd6f00] mb-2">
              Projects
            </h2>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-gradient-to-b from-[#1b1b1e] to-[#151517] border border-neutral-800">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-sm">TraineryHCM</span>
                  <a href="https://www.traineryhcm.com/" target="_blank" rel="noreferrer" className="text-[#fd6f00] hover:underline flex items-center gap-1">
                    https://www.traineryhcm.com/ <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-neutral-400">• Human Capital Management solution for employee and HR operations</p>
              </div>

              <div className="p-3 rounded-lg bg-gradient-to-b from-[#1b1b1e] to-[#151517] border border-neutral-800">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-sm">Trainery AI</span>
                  <a href="https://trainery.ai/" target="_blank" rel="noreferrer" className="text-[#fd6f00] hover:underline flex items-center gap-1">
                    https://trainery.ai/ <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-neutral-400">• AI-powered automation and business productivity platform</p>
              </div>

              <div className="p-3 rounded-lg bg-gradient-to-b from-[#1b1b1e] to-[#151517] border border-neutral-800">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white text-sm">CompBLDR</span>
                  <a href="https://compbldr.ai/" target="_blank" rel="noreferrer" className="text-[#fd6f00] hover:underline flex items-center gap-1">
                    https://compbldr.ai/ <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-neutral-400">• Compensation planning and benefits management system</p>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#fd6f00] mb-2">
              Languages
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="p-3 rounded-lg bg-gradient-to-b from-[#1b1b1e] to-[#151517] border border-neutral-800">
                  <span className="font-bold text-white block">{lang.name}</span>
                  <span className="text-neutral-400 text-xs block mb-2">{lang.level}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`w-2 h-2 rounded-full ${
                          dot <= lang.dots ? 'bg-[#fd6f00]' : 'bg-neutral-700'
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
