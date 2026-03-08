"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Factory,
  TrendingUp,
  HeartPulse,
  Briefcase,
  Building,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import type { SectionContent } from "@/lib/page-content-schema";

const fallbackIndustries = [
  {
    title: "Technology & Innovation",
    description:
      "Tech startups, SaaS companies, and established technology firms connect through our innovation forums, investor meetups, and collaboration events.",
    icon: <Brain className="w-6 h-6" />,
  },
  {
    title: "Manufacturing & Supply Chain",
    description:
      "Manufacturers, distributors, suppliers, and logistics companies find strategic partners through our industry expos and supply chain forums.",
    icon: <Factory className="w-6 h-6" />,
  },
  {
    title: "Financial Services",
    description:
      "Banks, investment firms, fintech companies, and insurance providers connect through our financial networking events and investment summits.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "Healthcare providers, medical device companies, pharmaceutical firms, and biotech startups connect through healthcare forums and research collaboration.",
    icon: <HeartPulse className="w-6 h-6" />,
  },
  {
    title: "Professional Services",
    description:
      "Consultants, law firms, marketing agencies, and professional service providers connect through business service forums and client referral networks.",
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    title: "Government & Public Sector",
    description:
      "Government agencies, public sector organizations, and NGOs connect through policy forums and public-private partnership events.",
    icon: <Building className="w-6 h-6" />,
  },
];

const IndustryTeaser = ({ content }: { content?: SectionContent }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case "Brain":
        return <Brain className="w-6 h-6" />;
      case "Factory":
        return <Factory className="w-6 h-6" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6" />;
      case "HeartPulse":
        return <HeartPulse className="w-6 h-6" />;
      case "Briefcase":
        return <Briefcase className="w-6 h-6" />;
      case "Building":
        return <Building className="w-6 h-6" />;
      default:
        return <Brain className="w-6 h-6" />;
    }
  };

  const industriesToUse = content?.cards?.length
    ? content.cards.map((card: any) => ({
        title: card.title,
        description: card.description,
        icon: getIcon(card.icon as string),
      }))
    : fallbackIndustries;

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-#0F6F73/20 to-transparent" />

      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,102,247,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,102,247,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative section-container z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label mb-6 md:mb-8 mx-auto"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-#0F6F73 animate-pulse" />
            {content?.badge ?? "INDUSTRIES WE SERVE"}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2 text-[#052525] mb-6"
          >
            {content?.title ? (
              <span
                dangerouslySetInnerHTML={{
                  __html: content.title.replace("\n", "<br />"),
                }}
              />
            ) : (
              <>
                Professional Networking Across <br />
                <span className="text-hero-gradient">Every Industry</span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="paragraph-sm md:paragraph-lg text-[#052525]/60"
          >
            {content?.description ??
              "Aloha Vista creates networking opportunities across all major business sectors. From technology startups to manufacturing giants, from financial services to healthcare innovators — our platform brings together the right people at the right time."}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {industriesToUse.map((industry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-6 md:p-8 bg-white/[0.02] border border-[#052525]/5 rounded-3xl hover:bg-white/[0.04] hover:border-#0F6F73/20 transition-all duration-500 flex flex-col items-start"
            >
              <div className="mb-6 p-3 rounded-2xl bg-#0F6F73/10 text-brand-primary-400 group-hover:scale-110 group-hover:bg-#0F6F73/20 group-hover:shadow-[0_0_20px_rgba(30,102,247,0.15)] transition-all duration-300">
                {industry.icon}
              </div>

              <h3 className="h3 text-[#052525] mb-4 group-hover:text-brand-primary-300 transition-colors">
                {industry.title}
              </h3>

              <p className="paragraph-lg text-[#052525]/60 leading-relaxed mb-6 flex-grow">
                {industry.description}
              </p>

              <div className="w-full h-1 rounded-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-#0F6F73/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 md:mt-20 flex justify-center"
        >
          <Link
            href="/pilot"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#052525]/5 hover:bg-[#052525]/10 text-[#052525] rounded-full font-medium transition-all border border-[#052525]/10 hover:border-#0F6F73/50 backdrop-blur-sm"
          >
            <span className="relative z-10">Get Free Pilot</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div> */}
      </div>
    </section>
  );
};

export default IndustryTeaser;
