'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Building, ArrowRight } from 'lucide-react';

interface PartnerCardProps {
  partnership: {
    icon: React.ReactNode;
    title: string;
    description: string;
    benefits: string[];
  };
  className?: string;
}

const PartnerCard: React.FC<PartnerCardProps> = ({ partnership, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group p-8 bg-white border border-brand-primary-200 rounded-xl hover:shadow-xl hover:border-brand-accent-500/30 transition-all duration-300 ${className || ''}`}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-brand-accent-100 rounded-lg flex items-center justify-center text-brand-accent-600 group-hover:bg-brand-accent-500 group-hover:text-white transition-colors">
          {partnership.icon}
        </div>
        <h3 className="h4 text-brand-primary-900">{partnership.title}</h3>
      </div>
      
      <p className="paragraph text-brand-primary-700 mb-6">
        {partnership.description}
      </p>
      
      <ul className="space-y-2">
        {partnership.benefits.map((benefit, index) => (
          <li key={index} className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-brand-accent-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-brand-primary-600">{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-6 border-t border-brand-primary-100">
        <button className="text-brand-accent-600 hover:text-brand-accent-700 font-medium flex items-center gap-2 transition-colors">
          Learn More
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default PartnerCard;
