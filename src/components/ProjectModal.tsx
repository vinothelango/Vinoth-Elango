import React from 'react';
import { X, ExternalLink, Check, Layers, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="bg-gradient-to-b from-[#1c1c20] via-[#161619] to-[#121214] border border-neutral-800/90 w-full max-w-2xl rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-neutral-800 bg-gradient-to-r from-[#18181c] via-[#141417] to-[#111114]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500/25 to-amber-500/20 text-[#fd6f00] border border-orange-500/30">
                {project.displayCategory}
              </span>
              {project.metrics && (
                <span className="text-xs text-neutral-400 font-medium">
                  • {project.metrics}
                </span>
              )}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent tracking-tight">
              {project.title}
            </h3>
          </div>
          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg bg-neutral-800/80 hover:bg-neutral-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Project Preview Image */}
          <div className="w-full h-52 sm:h-64 rounded-xl overflow-hidden relative border border-neutral-800 group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
              <span className="text-white font-medium text-sm">
                Role: {project.role}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-2">
              Project Overview
            </h4>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Deliverables / Features */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-3">
              Key Features & Deliverables
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300 bg-gradient-to-b from-[#1b1b1e] to-[#141416] p-2.5 rounded-lg border border-neutral-800/80"
                >
                  <Check className="w-4 h-4 text-[#fd6f00] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-2.5">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-md bg-neutral-800/80 text-neutral-200 border border-neutral-700/60 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-neutral-800 bg-gradient-to-r from-[#18181c] via-[#141417] to-[#111114] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-neutral-400">
            Pixel-Perfect Webflow Implementation
          </span>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-3.5 py-2 text-xs sm:text-sm text-neutral-300 hover:text-white rounded-md hover:bg-neutral-800 transition cursor-pointer"
            >
              Close
            </button>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#fd6f00] to-[#ea6200] hover:from-[#ea6200] hover:to-[#d65600] text-white px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-950/40"
            >
              <span>Open Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
