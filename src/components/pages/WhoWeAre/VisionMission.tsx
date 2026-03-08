'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { SectionContent } from '@/lib/page-content-schema';
import GlassPanel from '@/components/ui/GlassPanel';
import { Eye, Target, ArrowRight } from 'lucide-react';

interface VisionMissionProps {
  content?: SectionContent;
}

const VisionMission = ({ content }: VisionMissionProps) => {
  return (
    <section className="relative w-full py-32 bg-white overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-[-10%] w-[40%] h-[40%] bg-[#0F6F73]/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#f48d60]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#f48d60]" />
            <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.3em]">Our Purpose</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0F6F73] tracking-tight max-w-3xl leading-tight">
            {content?.title ? (
              <span dangerouslySetInnerHTML={{ __html: content.title }} />
            ) : (
              <>Driven by a <span className="text-[#f48d60]">Vision</span> to Empower Businesses Across Borders</>
            )}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="group"
          >
            <GlassPanel variant="light" className="h-full p-10 lg:p-14 border-slate-100 hover:border-[#0F6F73]/20 transition-colors duration-500 shadow-xl shadow-slate-100/50">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 bg-[#0F6F73]/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#0F6F73] group-hover:scale-110 transition-all duration-500">
                  <Eye className="w-8 h-8 text-[#0F6F73] group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-3xl font-bold text-[#0F6F73] mb-6">Our Vision</h3>
                <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
                  {content?.cards?.[0]?.description ?? 'To be the global benchmark for professional networking, creating a world where every business has the connections they need to thrive.'}
                </p>
                <div className="mt-auto pt-8 border-t border-slate-100">
                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {['Global Impact', 'Innovative Connectivity', 'Lasting Growth'].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#f48d60]" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#0F6F73]/60">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassPanel>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="group"
          >
            <GlassPanel variant="light" className="h-full p-10 lg:p-14 border-slate-100 hover:border-[#f48d60]/20 transition-colors duration-500 shadow-xl shadow-slate-100/50">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 bg-[#f48d60]/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#f48d60] group-hover:scale-110 transition-all duration-500">
                  <Target className="w-8 h-8 text-[#f48d60] group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-3xl font-bold text-[#0F6F73] mb-6">Our Mission</h3>
                <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
                  {content?.cards?.[1]?.description ?? 'To design and deliver premium networking experiences that bridge the gap between regional potential and global opportunity.'}
                </p>
                <div className="mt-auto pt-8 border-t border-slate-100">
                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {['Strategic Events', 'Vetted Network', 'Professional Excellence'].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0F6F73]" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#0F6F73]/60">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
