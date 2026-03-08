'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Users, Building, Globe, TrendingUp } from 'lucide-react';

interface BusinessMatchingProps {
  className?: string;
}

const BusinessMatching: React.FC<BusinessMatchingProps> = ({ className }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedPartnershipType, setSelectedPartnershipType] = useState('');

  const industries = [
    'Technology & Innovation',
    'Manufacturing & Supply Chain',
    'Financial Services',
    'Healthcare & Life Sciences',
    'Professional Services',
    'Government & Public Sector',
  ];

  const partnershipTypes = [
    'Strategic Partnership',
    'Investment Opportunity',
    'Technology Collaboration',
    'Market Expansion',
    'Supply Chain Partnership',
    'Joint Venture',
  ];

  const mockMatches = [
    {
      id: 1,
      company: 'TechCorp Solutions',
      industry: 'Technology & Innovation',
      partnershipType: 'Strategic Partnership',
      description: 'AI-powered SaaS company seeking strategic partners for market expansion',
      compatibility: 95,
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 2,
      company: 'Global Manufacturing Alliance',
      industry: 'Manufacturing & Supply Chain',
      partnershipType: 'Supply Chain Partnership',
      description: 'Manufacturing consortium looking for distribution partners across Africa',
      compatibility: 88,
      logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 3,
      company: 'FinTech Ventures',
      industry: 'Financial Services',
      partnershipType: 'Investment Opportunity',
      description: 'Investment fund seeking qualified fintech startups for Series A funding',
      compatibility: 92,
      logo: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80',
    },
  ];

  return (
    <div className={`space-y-8 ${className || ''}`}>
      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white border border-brand-primary-200 rounded-xl p-6"
      >
        <h3 className="h4 text-brand-primary-900 mb-6 flex items-center gap-2">
          <Search className="w-5 h-5" />
          Find Your Perfect Business Match
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary-400" />
            <input
              type="text"
              placeholder="Search companies, keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-brand-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="w-full px-4 py-3 border border-brand-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent-500 focus:border-transparent"
          >
            <option value="">All Industries</option>
            {industries.map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
          
          <select
            value={selectedPartnershipType}
            onChange={(e) => setSelectedPartnershipType(e.target.value)}
            className="w-full px-4 py-3 border border-brand-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent-500 focus:border-transparent"
          >
            <option value="">All Partnership Types</option>
            {partnershipTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* AI Matching Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        viewport={{ once: true }}
        className="bg-brand-accent-50 border border-brand-accent-200 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-brand-accent-600" />
          <h4 className="h4 text-brand-primary-900">AI-Powered Matching Insights</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-brand-accent-600 mb-1">92%</div>
            <div className="text-sm text-brand-primary-700">Match Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-brand-accent-600 mb-1">3.2x</div>
            <div className="text-sm text-brand-primary-700">Faster Connections</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-brand-accent-600 mb-1">85%</div>
            <div className="text-sm text-brand-primary-700">Partnership Success</div>
          </div>
        </div>
      </motion.div>

      {/* Match Results */}
      <div className="space-y-4">
        <h3 className="h4 text-brand-primary-900 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Recommended Matches
        </h3>
        
        {mockMatches.map((match, index) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white border border-brand-primary-200 rounded-xl p-6 hover:shadow-lg hover:border-brand-accent-500/30 transition-all duration-300"
          >
            <div className="flex items-start gap-6">
              {/* Company Logo */}
              <div className="w-16 h-16 bg-brand-primary-100 rounded-lg flex items-center justify-center">
                <Building className="w-8 h-8 text-brand-primary-600" />
              </div>
              
              {/* Company Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="h5 text-brand-primary-900 mb-1">{match.company}</h4>
                    <div className="flex items-center gap-4 text-sm text-brand-primary-600">
                      <span className="flex items-center gap-1">
                        <Globe className="w-3 h-3" />
                        {match.industry}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {match.partnershipType}
                      </span>
                    </div>
                  </div>
                  
                  {/* Compatibility Score */}
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-accent-600 mb-1">
                      {match.compatibility}%
                    </div>
                    <div className="text-xs text-brand-primary-600">Match</div>
                  </div>
                </div>
                
                <p className="paragraph-sm text-brand-primary-700 mb-4">
                  {match.description}
                </p>
                
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-brand-accent-500 text-white rounded-lg hover:bg-brand-accent-600 transition-colors">
                    Connect Now
                  </button>
                  <button className="px-4 py-2 border border-brand-primary-200 text-brand-primary-700 rounded-lg hover:bg-brand-primary-50 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BusinessMatching;
