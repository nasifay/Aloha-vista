'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Globe, TrendingUp, Lightbulb } from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';

interface OurStoryProps {
  content?: SectionContent;
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const OurStory = ({ content }: OurStoryProps) => {
  const timelineEvents: TimelineEvent[] = [
    {
      year: '2018',
      title: 'The Beginning',
      description: 'Founded with a vision to connect businesses in meaningful ways',
      icon: <Rocket className="w-6 h-6" />
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched our digital platform to reach global businesses',
      icon: <Globe className="w-6 h-6" />
    },
    {
      year: '2022',
      title: 'Expansion',
      description: 'Expanded to 15 countries with 5,000+ members',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      year: '2024',
      title: 'Innovation',
      description: 'Introduced AI-powered matchmaking and virtual events',
      icon: <Lightbulb className="w-6 h-6" />
    }
  ];

  const timelineIcons: Record<string, React.ReactNode> = {
    Rocket: <Rocket className="w-6 h-6" />,
    Globe: <Globe className="w-6 h-6" />,
    TrendingUp: <TrendingUp className="w-6 h-6" />,
    Lightbulb: <Lightbulb className="w-6 h-6" />,
  };

  const displayEvents: TimelineEvent[] = content?.steps?.length
    ? (content.steps as any[]).map((step) => ({
      year: step.year || '',
      title: step.title || '',
      description: step.description || '',
      icon: timelineIcons[step.icon || 'Rocket'] || <Rocket className="w-6 h-6" />,
    }))
    : timelineEvents;

  return (
    <section id="our-story" className="relative w-full py-32 bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '100px 100px' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 xl:px-[120px] 2xl:px-[200px] relative z-10">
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
                Our <span className="text-brand-orange-400">Story</span>
              </>
            )}
          </h2>
          <p className="text-xl text-brand-navy-600 max-w-3xl mx-auto">
            {content?.description ?? 'From a simple idea to a global networking powerhouse'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Timeline */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {displayEvents.map((event, index) => (
              <motion.div
                key={event.year + index}
                className="flex gap-6 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-brand-orange-500 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform duration-300">
                    {event.icon}
                  </div>
                  {index < displayEvents.length - 1 && (
                    <div className="w-0.5 h-16 bg-brand-navy-200 mt-2" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="text-brand-orange-500 font-bold text-lg mb-2">
                    {event.year}
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-brand-navy-700 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Visual Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-square max-w-[500px] mx-auto">
              {/* Main Image */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden bg-brand-navy-50">
                <img
                  src={content?.imageUrl || "/images/about-us-story.jpg"}
                  alt="Our Story"
                  className="w-full h-full object-cover opacity-0 transition-opacity duration-500"
                  onLoad={(e) => (e.currentTarget.style.opacity = '1')}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-900/50 to-transparent" />
              </div>

              {/* Floating Stats */}
              <motion.div
                className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg text-white"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm opacity-80">Members</div>
              </motion.div>

              <motion.div
                className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg text-white"
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-2xl font-bold">50+</div>
                <div className="text-sm opacity-80">Countries</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
