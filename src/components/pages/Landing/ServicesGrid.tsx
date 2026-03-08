"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { SectionContent } from "@/lib/page-content-schema";

interface ServiceCardProps {
  id: string;
  title: string;
  tag: string;
  description: string;
  details: string;
  index: number;
  image: string;
}

const ServiceCard = ({
  id,
  title,
  tag,
  description,
  details,
  index,
  image,
}: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-500"
    >
      {/* Image Header */}
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Subtle dark gradient at bottom of image for tag readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Tag badge — sits on top of image */}
        <div className="absolute bottom-3 left-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[9px] font-bold text-[#0F6F73] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f48d60] shrink-0" />
            {tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-base font-bold text-[#0F6F73] mb-2 group-hover:text-[#0F6F73]/80 transition-colors duration-300">
          {title}
        </h3>

        <p className="text-sm text-slate-500 leading-relaxed flex-1">
          {description}
        </p>

        {/* Expanded detail on hover */}
        <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-500 ease-in-out">
          <p className="text-xs text-slate-400 leading-relaxed pt-3 border-t border-slate-100 mt-3">
            {details}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const fallbackServices = [
  {
    id: "exclusive-events",
    title: "Exclusive Networking Events",
    tag: "Strategic Connections",
    description:
      "Curated business events that bring together vetted professionals, industry leaders, and decision-makers.",
    details:
      "From industry-specific forums to cross-sector networking sessions — we create environments where meaningful partnerships happen naturally.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "vip-membership",
    title: "VIP Membership",
    tag: "Priority Access",
    description:
      "Verified membership program that gives you priority access to exclusive events and private networking sessions.",
    details:
      "Member directory access, personalized matchmaking, and premium business development resources for accelerated growth.",
    image:
      "https://images.unsplash.com/photo-1497366214041-951634fe6c59?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "partnership-facilitation",
    title: "Partnership Facilitation",
    tag: "Collaboration",
    description:
      "Strategic partnership matching and facilitation services for businesses with complementary goals.",
    details:
      "We connect businesses with investment opportunities and help structure collaboration agreements that drive mutual growth.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "business-forums",
    title: "Business Forums",
    tag: "Industry Insights",
    description:
      "Regular industry-specific forums and discussion groups where members share insights and opportunities.",
    details:
      "From tech innovation to market expansion — focused conversations that lead to actionable business intelligence.",
    image:
      "https://images.unsplash.com/photo-1515183929125-b7652e8c5e7c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "international-events",
    title: "International Events",
    tag: "Global Reach",
    description:
      "Cross-border networking events and international business delegations for market expansion.",
    details:
      "We help you expand into new markets through curated global connections, cultural exchange programs, and international partnership opportunities.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

const ServicesGrid = ({ content }: { content?: SectionContent }) => {
  const services = content?.cards?.length
    ? content.cards.map((card: any, index: number) => ({
      id: fallbackServices[index]?.id ?? `service-${index}`,
      title: card.title,
      tag: card.tag ?? "",
      description: card.description,
      details: fallbackServices[index]?.details ?? "",
      image: card.imageUrl ?? fallbackServices[index]?.image,
    }))
    : fallbackServices;

  return (
    <section className="relative py-24 bg-[#f8fafc] overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0F6F73]/10 to-transparent" />
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-[#0F6F73]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="h-px w-8 bg-[#f48d60]" />
            <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">
              {content?.badge ?? "Professional Networking Services"}
            </span>
            <span className="h-px w-8 bg-[#f48d60]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight mb-4"
          >
            {content?.title ? (
              <>{content.title}</>
            ) : (
              <>
                Everything Your Business Needs to{" "}
                <span className="text-[#f48d60]">Grow Through Connections</span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
          >
            {content?.description ??
              "From exclusive networking events and partnership facilitation to VIP membership and business collaboration — one platform, multiple growth pathways."}
          </motion.p>
        </div>

        {/* Cards — 3 col top row, then 2 col bottom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service, index) => (
            <ServiceCard key={index} index={index} {...service} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 lg:max-w-[66.67%] mx-auto">
          {services.slice(3, 5).map((service, index) => (
            <ServiceCard key={index + 3} index={index + 3} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
