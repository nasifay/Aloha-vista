'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Phone, Rocket, FileCheck } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Fill out the form below',
    subtitle: '(takes 2 minutes)',
    description:
      'Tell us about your business, your challenges, and what you need help with.',
    icon: FileText,
  },
  {
    id: '02',
    title: 'We schedule a 30-minute discovery call',
    subtitle: '(within 48 hours)',
    description:
      "We'll learn about your operations, answer your questions, and scope the pilot.",
    icon: Phone,
  },
  {
    id: '03',
    title: 'We design, staff, and launch your pilot',
    subtitle: '(within 5-7 business days)',
    description:
      'Your dedicated team is assembled, SOPs are written, and operations go live.',
    icon: Rocket,
  },
  {
    id: '04',
    title: 'You get a full performance report',
    subtitle: '(at the end of week 2)',
    description:
      'See the results with hard data on SLA compliance, quality, and cost impact.',
    icon: FileCheck,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const HowItWorks = () => {
  return (
    <section className="relative w-full py-24 bg-[#020617] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="section-label mb-6"
          >
            HOW THE PILOT WORKS
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2 text-white"
          >
            Four Simple <span className="text-hero-gradient">Steps</span>
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              className="relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-brand-primary-500/20 to-transparent" />
              )}

              <div className="flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="relative w-24 h-24 mb-6 flex items-center justify-center bg-[#020617] border border-white/10 rounded-full group-hover:border-brand-primary-500/50 transition-colors duration-500">
                  <div className="absolute inset-2 rounded-full border border-dashed border-white/10 group-hover:border-brand-primary-500/30 group-hover:rotate-180 transition-all duration-700 ease-in-out" />
                  <div className="relative z-10 text-brand-primary-400 group-hover:text-white transition-colors duration-300">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div className="absolute -top-2 bg-[#020617] px-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest border border-white/10 rounded-full">
                    Step {step.id}
                  </div>
                </div>

                <h3 className="h5 text-white mb-2">{step.title}</h3>
                <span className="text-xs text-brand-primary-400 mb-4 block">
                  {step.subtitle}
                </span>
                <p className="paragraph-sm text-brand-secondary-500/60 max-w-xs">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
