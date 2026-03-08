"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, BrainCircuit, Globe } from "lucide-react";
import Image from "next/image";
import type { SectionContent } from "@/lib/page-content-schema";

const trustData = [
  {
    title: "Verified Professional Network",
    description:
      "Every member is verified and vetted. We ensure quality connections through our exclusive membership system and professional screening process — no random networking, only strategic business relationships.",
    icon: ShieldCheck,
    accent: "#0F6F73",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    stat: { value: "100%", label: "Verified Members" },
  },
  {
    title: "Curated Events & Matchmaking",
    description:
      "Our intelligent matchmaking system connects you with the right partners based on business goals, industry focus, and growth objectives. Personalised event invitations and partnership opportunities.",
    icon: BrainCircuit,
    accent: "#f48d60",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    stat: { value: "95%", label: "Match Success Rate" },
  },
  {
    title: "Global Reach, Local Expertise",
    description:
      "Operating across Africa, the Middle East, and beyond, with local market knowledge and international business connections. Cross-border networking with cultural and market insights.",
    icon: Globe,
    accent: "#0F6F73",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    stat: { value: "50+", label: "Countries" },
  },
];

const TrustSection = ({ content }: { content?: SectionContent }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case "ShieldCheck": return ShieldCheck;
      case "BrainCircuit": return BrainCircuit;
      case "Globe": return Globe;
      default: return ShieldCheck;
    }
  };

  const pointsToUse = content?.cards?.length
    ? content.cards.map((card: any, i: number) => ({
      ...trustData[i],
      title: card.title,
      description: card.description,
      icon: getIcon(card.icon as string),
      image: card.imageUrl || trustData[i]?.image,
    }))
    : trustData;

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0F6F73]/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="h-px w-8 bg-[#f48d60]" />
              <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">
                {content?.badge ?? "Why Businesses Trust Aloha Vista"}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight"
            >
              {content?.title ?? (
                <>
                  The Platform Built for{" "}
                  <span className="text-[#f48d60]">Business Growth</span>
                </>
              )}
            </motion.h2>
          </div>
        </div>

        {/* Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pointsToUse.map((point, i) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
                className="group relative flex flex-col bg-[#f8fafc] rounded-2xl border border-slate-100 overflow-hidden hover:bg-white hover:shadow-lg hover:border-slate-200 transition-all duration-500 cursor-default"
              >
                {/* Image header */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={point.image}
                    alt={point.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 opacity-70 group-hover:opacity-80 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${point.accent}CC 0%, ${point.accent}44 100%)`,
                    }}
                  />
                  {/* Stat badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 text-center">
                    <div className="text-lg font-bold" style={{ color: point.accent }}>
                      {point.stat.value}
                    </div>
                    <div className="text-[8px] text-slate-500 uppercase tracking-wider font-medium">
                      {point.stat.label}
                    </div>
                  </div>
                  {/* Icon */}
                  <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <Icon className="w-5 h-5" style={{ color: point.accent }} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Orange accent top line on hover */}
                  <div
                    className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"
                    style={{
                      backgroundImage: `linear-gradient(to right, transparent, ${point.accent}, transparent)`,
                    }}
                  />

                  <h3 className="text-base font-bold text-[#0F6F73] mb-3">
                    {point.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed flex-1">
                    {point.description}
                  </p>

                  {/* Bottom accent */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: point.accent }}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Aloha Vista Guarantee
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
