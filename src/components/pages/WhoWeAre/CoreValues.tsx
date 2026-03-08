'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Star, Shield, Lightbulb, TrendingUp, ArrowUpRight, Heart } from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';
import GlassPanel from '@/components/ui/GlassPanel';

const CoreValues = ({ content }: { content?: SectionContent }) => {
  const enhancedValues = [
    {
      title: 'Collaboration',
      description: 'We believe strong partnerships drive success and innovation in business.',
      icon: <Users className="w-6 h-6" />,
      stats: 'Partnerships',
      color: 'orange'
    },
    {
      title: 'Excellence',
      description: 'We deliver high-quality professional events and experiences.',
      icon: <Star className="w-6 h-6" />,
      stats: 'Quality',
      color: 'navy'
    },
    {
      title: 'Integrity',
      description: 'We operate with honesty, transparency, and professionalism.',
      icon: <Shield className="w-6 h-6" />,
      stats: 'Trust',
      color: 'orange'
    },
    {
      title: 'Innovation',
      description: 'We encourage new ideas and creative business solutions.',
      icon: <Lightbulb className="w-6 h-6" />,
      stats: 'Creative',
      color: 'navy'
    },
    {
      title: 'Growth',
      description: 'We focus on creating opportunities that help businesses succeed.',
      icon: <TrendingUp className="w-6 h-6" />,
      stats: 'Progress',
      color: 'orange'
    },
    {
      title: 'Community',
      description: 'We build lasting relationships and support networks.',
      icon: <Heart className="w-6 h-6" />,
      stats: 'Connection',
      color: 'navy'
    }
  ];

  const valueIcons: Record<string, React.ReactNode> = {
    Users: <Users className="w-6 h-6" />,
    Star: <Star className="w-6 h-6" />,
    Shield: <Shield className="w-6 h-6" />,
    Lightbulb: <Lightbulb className="w-6 h-6" />,
    TrendingUp: <TrendingUp className="w-6 h-6" />,
    Heart: <Heart className="w-6 h-6" />,
  };

  const displayValues = content?.cards?.length
    ? content.cards.map((card: any, i: number) => ({
      title: card.title || '',
      description: card.description || '',
      icon: valueIcons[card.icon || 'Star'] || <Star className="w-6 h-6" />,
      stats: card.tag || 'Value',
      color: i % 2 === 0 ? 'orange' : 'navy'
    }))
    : enhancedValues;

  return (
    <section className="relative w-full py-32 bg-white overflow-hidden">
      {/* Background Subtle Accents */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-[#f48d60]/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#0F6F73]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#0F6F73]/20" />
              <div className="text-[#0F6F73] font-bold tracking-[0.3em] uppercase text-[10px]">
                Our Principles
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0F6F73] leading-tight tracking-tight">
              A Foundation Built on <br />
              <span className="text-[#f48d60]">Unwavering</span> Values
            </h2>
          </motion.div>

          <motion.p
            className="text-slate-500 text-lg max-w-sm font-medium leading-relaxed"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            {content?.description ?? 'These fundamental beliefs guide our every decision, ensuring we deliver consistent value to our partners.'}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayValues.map((value: any, index: number) => (
            <motion.div
              key={value.title}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <GlassPanel variant="light" className="h-full p-10 border-slate-100 hover:border-[#0F6F73]/20 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/50">
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${value.color === 'orange'
                      ? 'bg-[#f48d60]/10 group-hover:bg-[#f48d60]'
                      : 'bg-[#0F6F73]/5 group-hover:bg-[#0F6F73]'
                    } transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    {React.cloneElement(value.icon as React.ReactElement<any>, {
                      className: `w-6 h-6 ${value.color === 'orange'
                          ? 'text-[#f48d60] group-hover:text-white'
                          : 'text-[#0F6F73] group-hover:text-white'
                        } transition-colors duration-500`
                    })}
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-[#f48d60] transition-colors duration-500">{value.stats}</div>
                </div>

                <h3 className="text-2xl font-bold text-[#0F6F73] mb-4 group-hover:text-[#f48d60] transition-colors duration-500">
                  {value.title}
                </h3>

                <p className="text-slate-600 leading-relaxed font-medium">
                  {value.description}
                </p>
              </GlassPanel>
            </motion.div>
          ))}

          {/* Join CTA Card Redesigned */}
          <motion.div
            className="group relative overflow-hidden rounded-2xl p-10 flex flex-col justify-between min-h-[320px] cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            onClick={() => window.location.href = '/membership'}
          >
            <div className="absolute inset-0 bg-[#0F6F73] group-hover:bg-[#0F6F73]/95 transition-colors duration-500" />

            {/* Animated Glow */}
            <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-[#f48d60]/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-auto">
                <h3 className="text-3xl font-bold text-white mb-6 leading-tight">
                  Experience Our <br /> Values in <span className="text-[#f48d60]">Action</span>
                </h3>
                <p className="text-white/70 text-lg leading-relaxed font-medium mb-8">
                  Join our elite network of professionals and scale your business with strategic partnerships.
                </p>
              </div>

              <div className="flex items-center gap-4 text-white font-bold uppercase text-[10px] tracking-[0.2em] group-hover:gap-6 transition-all duration-500">
                Join our network <ArrowUpRight className="w-5 h-5 text-[#f48d60]" />
              </div>
            </div>

            <div className="absolute bottom-10 right-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
              <Users className="w-32 h-32 text-white" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
