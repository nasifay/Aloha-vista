'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Brain, BarChart3 } from 'lucide-react';

const features = [
  {
    title: 'Operations Assessment',
    description:
      "We audit your current operations, map your workflows, and identify the highest-impact area for the pilot — whether that's customer support, back-office, IT, or automation.",
    icon: Search,
  },
  {
    title: 'Dedicated Pilot Team',
    description:
      'A small, trained, dedicated remote team (2-3 people) is allocated to your engagement with a team lead, SOPs, and defined deliverables. Real people doing real work on your actual operations.',
    icon: Users,
  },
  {
    title: 'AI Integration',
    description:
      'Where possible, we deploy AI-powered workflows during the pilot — intelligent routing, automated data validation, or smart reporting — so you can see the difference intelligent operations makes.',
    icon: Brain,
  },
  {
    title: 'Full Performance Report',
    description:
      'At the end of 2 weeks, you receive a detailed performance report showing SLA compliance, output quality, cost analysis, AI impact metrics, and a proposal for scaling.',
    icon: BarChart3,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

const WhatYouGet = () => {
  return (
    <section className="relative w-full py-24 bg-[#020617] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="section-label mb-6"
          >
            WHAT YOU GET
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2 text-white"
          >
            Here&apos;s Exactly What&apos;s <span className="text-hero-gradient">Included</span>
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-brand-primary-500/30 transition-all duration-500"
            >
              <div className="mb-6 w-14 h-14 rounded-2xl bg-brand-primary-500/10 text-brand-primary-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="h4 text-white mb-4">{feature.title}</h3>
              <p className="paragraph text-brand-secondary-500/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatYouGet;
