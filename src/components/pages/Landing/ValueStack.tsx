"use client";

import React from "react";
import { motion } from "framer-motion";
import { Scan, TrendingUp, BarChart3 } from "lucide-react";
import Image from "next/image";
import type { SectionContent } from "@/lib/page-content-schema";

const fallbackPoints = [
  {
    title: "Strategic Connections",
    description:
      "Access exclusive networking events with vetted professionals, investors, and industry leaders who can transform your business trajectory through meaningful relationships.",
    icon: Scan,
    accent: "#f48d60",
  },
  {
    title: "Partnership Opportunities",
    description:
      "Discover strategic partnerships, investment opportunities, and collaboration prospects that align with your business goals through our curated matchmaking system.",
    icon: TrendingUp,
    accent: "#0F6F73",
  },
  {
    title: "Market Expansion",
    description:
      "Break into new markets and industries through our curated business forums, international events, and cross-border networking opportunities that accelerate global growth.",
    icon: BarChart3,
    accent: "#0F6F73",
  },
];

const FEATURE_IMAGE =
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80";

const ValueStack = ({ content }: { content?: SectionContent }) => {
  // Use CMS image if available, otherwise use default
  const featureImageUrl = content?.imageUrl || FEATURE_IMAGE;
  
  const points = content?.cards?.length
    ? content.cards.map((card: any, i: number) => ({
      title: card.title,
      description: card.description,
      icon: [Scan, TrendingUp, BarChart3][i] ?? Scan,
      accent: ["#f48d60", "#0F6F73", "#0F6F73"][i] ?? "#f48d60",
    }))
    : fallbackPoints;

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0F6F73]/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Professional image with floating badge ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl">
              <Image
                src={featureImageUrl}
                alt={content?.imageAlt || "Business partnership meeting"}
                fill
                className="object-cover object-center"
              />
              {/* Subtle navy overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F6F73]/40 via-transparent to-transparent" />
            </div>

            {/* Floating stat card — bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg px-5 py-4 flex items-center gap-4 border border-slate-100"
            >
              <div className="w-10 h-10 rounded-xl bg-[#f48d60]/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#f48d60]" />
              </div>
              <div>
                <div className="text-xl font-bold text-[#0F6F73]">500+</div>
                <div className="text-xs text-slate-400 font-medium">Partnerships Formed</div>
              </div>
            </motion.div>

            {/* Floating badge — top right */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="absolute -top-5 -right-5 bg-[#0F6F73] text-white rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#f48d60] animate-pulse" />
              <span className="text-xs font-semibold">Network Active</span>
            </motion.div>
          </motion.div>

          {/* ── Right: Content ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="h-px w-8 bg-[#f48d60]" />
              <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">
                {content?.badge ?? "Value Stack"}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight mb-10"
            >
              {content?.title ? (
                <>{content.title}</>
              ) : (
                <>
                  Three Benefits of{" "}
                  <span className="text-[#f48d60]">Strategic Networking</span>
                </>
              )}
            </motion.h2>

            <div className="flex flex-col gap-5">
              {points.map((point, i) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                    className="group flex items-start gap-4 p-5 rounded-2xl bg-[#f8fafc] hover:bg-white hover:shadow-md border border-transparent hover:border-slate-100 transition-all duration-300 cursor-default"
                  >
                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${point.accent}15` }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: point.accent }}
                      />
                    </div>

                    {/* Text */}
                    <div>
                      <h4 className="text-sm font-bold text-[#0F6F73] mb-1">
                        {point.title}
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueStack;
