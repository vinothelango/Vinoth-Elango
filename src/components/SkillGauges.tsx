import React from 'react';
import { SKILL_GAUGES } from '../data/portfolioData';

export const SkillGauges: React.FC = () => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="mt-16 pt-12 border-t border-neutral-800/80">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 justify-center">
        {SKILL_GAUGES.map((gauge, index) => {
          const strokeDashoffset =
            circumference - (gauge.percentage / 100) * circumference;

          return (
            <div
              key={gauge.name}
              id={`skill-gauge-${index}`}
              className="flex flex-col items-center text-center group"
            >
              {/* Circular Gauge */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-3">
                <svg
                  className="w-full h-full -rotate-90 transform"
                  viewBox="0 0 100 100"
                >
                  {/* Background Track */}
                  <defs>
                    <linearGradient id={`gauge-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fd6f00" />
                      <stop offset="100%" stopColor="#ff9933" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="text-neutral-800/80 stroke-current"
                    strokeWidth="7"
                    fill="transparent"
                  />
                  {/* Active Gradient Orange Stroke */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    stroke={`url(#gauge-grad-${index})`}
                    strokeWidth="7"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000 ease-out drop-shadow-[0_0_10px_rgba(253,111,0,0.5)]"
                  />
                </svg>

                {/* Inner Percentage Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-white font-bold text-base sm:text-lg tracking-tight group-hover:text-[#fd6f00] transition-colors">
                    {gauge.label}
                  </span>
                </div>
              </div>

              {/* Gauge Label */}
              <h4 className="text-sm font-semibold text-neutral-200 mb-0.5 tracking-tight">
                {gauge.name}
              </h4>
              <span className="text-xs text-neutral-400 font-medium">
                Proficiency
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
