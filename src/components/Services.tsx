import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/portfolioData';
import { Globe, Layout, Layers, ShieldCheck, Database, Zap, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6" />,
  Layout: <Layout className="w-6 h-6" />,
  Layers: <Layers className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
};

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-[#111113] via-[#151518] to-[#111113] relative overflow-hidden">
      {/* Background ambient gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/10 via-[#fd6f00]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500/15 to-transparent border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
            What I Deliver
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent tracking-tight mb-3">
            Services & Solutions
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-6">
            I transform complex Figma designs into modern, responsive, and high-performance Webflow and front-end architectures.
          </p>

          {/* Any Type of Custom Website Available Keyword Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-4 rounded-xl bg-gradient-to-r from-[#1c1c20]/90 via-[#18181b]/90 to-[#141416]/90 border border-orange-500/30 shadow-lg backdrop-blur-sm"
          >
            <div className="flex items-center justify-center gap-2 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#fd6f00] shadow-[0_0_6px_#fd6f00]"></span>
              <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                Any Type of Custom Website Available
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                'SaaS Websites',
                'E-Commerce Stores',
                'B2B Corporate Sites',
                'Fintech Platforms',
                'Creative Portfolios',
                'Landing Pages',
                'Webflow CMS Portals',
                'Custom Web Apps',
              ].map((keyword, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-[#111114] border border-neutral-700/80 text-xs font-medium text-neutral-300 hover:text-white hover:border-orange-500/60 transition-colors"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* 3x2 Grid Cards with Gradient styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              id={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-gradient-to-b from-[#1d1d22] via-[#17171a] to-[#121214] hover:from-[#232329] hover:to-[#17171a] border border-neutral-800/90 hover:border-orange-500/40 rounded-2xl p-7 transition-all duration-300 group flex flex-col justify-between shadow-xl hover:shadow-[0_10px_30px_-10px_rgba(253,111,0,0.25)] hover:-translate-y-1.5 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500/5 group-hover:bg-orange-500/15 rounded-full blur-xl transition-all pointer-events-none"></div>

              <div className="relative z-10">
                {/* Icon in gradient circle */}
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/30 text-[#fd6f00] flex items-center justify-center mb-5 group-hover:bg-gradient-to-r group-hover:from-[#fd6f00] group-hover:to-[#ea6200] group-hover:text-white transition-all duration-300 shadow-md shadow-orange-950/20">
                  {iconMap[service.iconName] || <Globe className="w-6 h-6" />}
                </div>

                {/* Title */}
                <h3 className="text-white text-lg font-bold mb-3 group-hover:text-[#fd6f00] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
              </div>

              {/* Key Bullet Points */}
              {service.points && (
                <div className="pt-4 border-t border-neutral-800/80 mt-2 relative z-10">
                  <ul className="space-y-1.5">
                    {service.points.map((pt, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-neutral-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#fd6f00] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

