'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BlurInText } from '@/components/ui/blur-in-text';

const Hero = () => {
  return (
    <section className="relative w-full min-h-[550px] flex flex-col items-center justify-center overflow-hidden bg-[#020617] hero-bg">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-primary-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-guide/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1100px] section-container text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          GET FREE PILOT
        </motion.div>

        <BlurInText
          text="Get Your Free 2-Week Intelligent Operations Pilot"
          className="text-white h1 mb-6 max-w-4xl mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="paragraph-lg text-brand-secondary-500/70 max-w-2xl mx-auto mb-10"
        >
          Experience what &quot;Outsourcing, Intelligently&quot; actually looks like. We&apos;ll assign 
          a dedicated team, define clear deliverables, integrate AI where it makes sense, 
          and deliver a full performance report — at zero cost, with zero commitment. 
          The fastest way to know if Blih Ops is right for you.
        </motion.p>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#020617] to-transparent z-10" />
    </section>
  );
};

export default Hero;
