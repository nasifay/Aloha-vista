"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Filter, Clock, Globe, AlertCircle } from "lucide-react";
import type { SectionContent } from "@/lib/page-content-schema";

const ProblemSection = ({ content }: { content?: SectionContent }) => {
  const fallbackProblems = [
    {
      title: "The Connection Gap",
      subtitle: "Superficial Relationships Are Limiting Your Growth",
      description:
        "You're meeting people but not forming meaningful partnerships. Every event feels like starting over, with no follow-up system or relationship nurturing strategy.",
      icon: <Users className="w-6 h-6" />,
    },
    {
      title: "The Opportunity Filter",
      subtitle: "You're Missing the Right Opportunities",
      description:
        "You're attending events but not connecting with decision-makers, investors, or strategic partners who can transform your business. Quality connections are filtered out by exclusive circles.",
      icon: <Filter className="w-6 h-6" />,
    },
    {
      title: "The Time Drain",
      subtitle: "What Works for 1 Breaks at 10",
      description:
        "Manual networking processes don't scale. Every new potential partnership means more research, more follow-ups, more administrative work. You need intelligent systems, not just more coffee meetings.",
      icon: <Clock className="w-6 h-6" />,
    },
    {
      title: "The Geographic Barrier",
      subtitle: "Your Business Is Limited by Location",
      description:
        "You're constrained by local markets and regional networks. International expansion feels impossible without the right global connections and cross-border partnerships.",
      icon: <Globe className="w-6 h-6" />,
    },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case "Users":
        return <Users className="w-6 h-6" />;
      case "Filter":
        return <Filter className="w-6 h-6" />;
      case "Clock":
        return <Clock className="w-6 h-6" />;
      case "Globe":
        return <Globe className="w-6 h-6" />;
      default:
        return <Users className="w-6 h-6" />;
    }
  };

  const problems = content?.cards?.length
    ? content.cards.map((card: any) => ({
        title: card.title,
        subtitle: card.tag ?? "", // Map tag to subtitle since schema has tag instead of subtitle for cards
        description: card.description,
        icon: getIcon(card.icon as string),
      }))
    : fallbackProblems;

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-primary-500/20 to-transparent" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-primary-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative section-container z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label mb-8 mx-auto"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary-500 animate-pulse" />
            {content?.badge ?? "THE REAL COST OF LIMITED BUSINESS CONNECTIONS"}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2 text-brand-primary-900 mb-8"
          >
            {content?.title ? (
              <>{content.title}</>
            ) : (
              <>
                Great Businesses Stall When <br />
                <span className="text-hero-gradient">
                  Networking Opportunities Are Limited
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="paragraph-lg text-brand-primary-900/60 max-w-2xl mx-auto whitespace-pre-line"
          >
            {content?.description ??
              `You didn't start your business to be isolated, missing strategic partnerships, or struggle to find the right connections. But here you are — attending generic events, collecting business cards that go nowhere, and wondering why your growth feels stagnant every quarter.
            Traditional networking events promise connections but deliver superficial conversations. And trying to build relationships alone is time-consuming, expensive, and inefficient. There's a smarter way.`}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                ease: [0.21, 0.45, 0.32, 0.9],
              }}
              viewport={{ once: true }}
              className="group relative p-10 bg-white/[0.03] border border-brand-primary-900/10 rounded-[2.5rem] hover:bg-white/[0.05] hover:border-brand-primary-500/30 transition-all duration-500 overflow-hidden"
            >
              {/* Card Hover Glow */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-brand-primary-500/10 to-transparent rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="mb-8 w-14 h-14 flex items-center justify-center bg-brand-primary-500/10 rounded-2xl border border-brand-primary-500/20 text-brand-primary-400 group-hover:scale-110 group-hover:bg-brand-primary-500 group-hover:text-brand-primary-900 group-hover:border-brand-primary-500 transition-all duration-500 shadow-xl">
                  {problem.icon}
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-1 h-4 rounded-full bg-brand-primary-500/40 group-hover:bg-brand-primary-500 transition-colors" />
                  <span className="text-xs font-mono text-brand-primary-400/80 uppercase tracking-widest">
                    {problem.title}
                  </span>
                </div>

                <h3 className="h4 text-brand-primary-900 mb-4 group-hover:text-brand-primary-100 transition-colors">
                  {problem.subtitle}
                </h3>

                <p className="paragraph-lg text-brand-primary-900/60 leading-relaxed group-hover:text-brand-primary-900/70 transition-colors">
                  {problem.description}
                </p>
              </div>

              {/* Interactive Corner Accent */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <AlertCircle className="w-5 h-5 text-brand-primary-500 opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
