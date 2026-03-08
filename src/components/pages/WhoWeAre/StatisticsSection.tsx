'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, TrendingUp, DollarSign } from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';

interface StatisticsSectionProps {
    content?: SectionContent;
}

const StatisticsSection = ({ content }: StatisticsSectionProps) => {
    const fallbackStats = [
        {
            number: '10,000+',
            label: 'Global Members',
            description: 'Professionals from 50+ countries',
            icon: <Users className="w-8 h-8" />
        },
        {
            number: '500+',
            label: 'Annual Events',
            description: 'Networking opportunities worldwide',
            icon: <Calendar className="w-8 h-8" />
        },
        {
            number: '98%',
            label: 'Satisfaction Rate',
            description: 'Member satisfaction and retention',
            icon: <TrendingUp className="w-8 h-8" />
        },
        {
            number: '$50M+',
            label: 'Business Value Created',
            description: 'Through partnerships and deals',
            icon: <DollarSign className="w-8 h-8" />
        }
    ];

    const icons = [<Users key="users" />, <Calendar key="calendar" />, <DollarSign key="dollar" />, <TrendingUp key="trending" />];

    const displayStats = content?.stats?.length
        ? content.stats.map((stat, i) => ({
            number: stat.value,
            label: stat.label,
            description: '', // Description not in stats schema
            icon: icons[i % icons.length]
        }))
        : fallbackStats;

    return (
        <section className="relative w-full py-32 bg-gradient-to-br from-brand-orange-50 to-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 xl:px-[120px] 2xl:px-[200px]">
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy-900 mb-6">
                        {content?.title ? (
                            <span dangerouslySetInnerHTML={{ __html: content.title }} />
                        ) : (
                            <>
                                Our <span className="text-brand-orange-400">Impact</span> by Numbers
                            </>
                        )}
                    </h2>
                    <p className="text-xl text-brand-navy-600 max-w-3xl mx-auto">
                        {content?.description ?? 'Measurable results that demonstrate our commitment to success'}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayStats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            className="text-center group"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-white/80 backdrop-blur-md border border-white/30 rounded-2xl p-8 h-full shadow-sm hover:shadow-md transition-all duration-300">
                                <div className="w-16 h-16 bg-brand-orange-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {React.cloneElement(stat.icon as React.ReactElement<any>, { className: 'w-8 h-8 text-brand-orange-600' })}
                                </div>

                                <motion.div
                                    className="text-4xl font-bold text-brand-navy-900 mb-4"
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
                                    viewport={{ once: true }}
                                >
                                    {stat.number}
                                </motion.div>

                                <h3 className="text-xl font-semibold text-brand-navy-900 mb-2">
                                    {stat.label}
                                </h3>

                                <p className="text-brand-navy-700">
                                    {stat.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatisticsSection;
