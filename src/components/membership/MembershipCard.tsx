'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import { Crown, CheckCircle, Star } from 'lucide-react';

interface MembershipCardProps {
  tier: {
    name: string;
    price: string;
    period: string;
    features: string[];
    highlighted: boolean;
  };
  onSelect: (tier: string) => void;
}

const MembershipCard: React.FC<MembershipCardProps> = ({ tier, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
        tier.highlighted 
          ? 'border-brand-accent-500 bg-brand-accent-50 shadow-xl scale-105' 
          : 'border-brand-primary-200 bg-white hover:border-brand-primary-300 hover:shadow-lg'
      }`}
    >
      {tier.highlighted && (
        <div className="absolute -top-4 right-4">
          <span className="px-3 py-1 bg-brand-accent-500 text-white text-xs font-medium rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          {tier.highlighted && <Crown className="w-6 h-6 text-brand-accent-500" />}
          <h3 className="h3 text-brand-primary-900">{tier.name}</h3>
        </div>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-3xl font-bold text-brand-primary-900">{tier.price}</span>
          <span className="text-brand-primary-600">{tier.period}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {tier.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-brand-accent-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-brand-primary-700">{feature}</span>
          </li>
        ))}
      </ul>

      <ShinyButton 
        className="w-full"
        onClick={() => onSelect(tier.name)}
      >
        Get Started
      </ShinyButton>
    </motion.div>
  );
};

export default MembershipCard;
