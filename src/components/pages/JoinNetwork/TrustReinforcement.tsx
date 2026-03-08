'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, TrendingUp } from 'lucide-react';

const trustPoints = [
  {
    title: 'Zero Risk',
    description:
      "No contracts, no fees, no obligations. Just proof. This is the easiest way to test cost-effective outsourcing for your business.",
    icon: Shield,
  },
  {
    title: 'Real Work, Real Team',
    description:
      "This isn't a demo. We deploy real people on real tasks from your business, with AI-powered tools and SLA tracking from day one.",
    icon: Users,
  },
  {
    title: 'Data-Driven Decision',
    description:
      'At the end, you have a performance report with hard numbers — SLA data, quality scores, cost analysis, and a clear scaling proposal. Make a decision based on evidence.',
    icon: TrendingUp,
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

const TrustReinforcement = () => {
  return (
    <section className="relative w-full py-24 bg-[#020617] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="section-label mb-6"
          >
            WHY START WITH A PILOT
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2 text-white"
          >
            Why Smart Companies Start <br />
            <span className="text-hero-gradient">With a Pilot</span>
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              variants={itemVariants}
              className="group p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="mb-6 w-14 h-14 rounded-2xl bg-brand-primary-500/10 text-brand-primary-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <point.icon className="w-7 h-7" />
              </div>
              <h3 className="h5 text-white mb-4">{point.title}</h3>
              <p className="paragraph text-brand-secondary-500/60 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustReinforcement;
