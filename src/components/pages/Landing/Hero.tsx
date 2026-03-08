"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import ShinyButton from "@/components/ui/ShinyButton";
import { BlurInText } from "@/components/ui/blur-in-text";
import GlassPanel from "@/components/ui/GlassPanel";
import Link from "next/link";
import Image from "next/image";
import { Users, Handshake, Globe } from "lucide-react";
import type { SectionContent } from "@/lib/page-content-schema";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80";

const Hero = ({ content }: { content?: SectionContent }) => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-8%"]);

  // Use stats from content if available, otherwise fallback to hardcoded stats
  const heroStats = (content?.stats as Array<{value: string, label: string, icon?: string}>) || [
    { value: "10K+", label: "Members", icon: "Users" },
    { value: "500+", label: "Partnerships", icon: "Handshake" },
    { value: "50+", label: "Countries", icon: "Globe" },
  ];

  // Use video URL from content if available, otherwise fallback to default
  const videoUrl = (content?.videoUrl as string) || "/videos/hero-wave.mp4";

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-32 md:pt-40 pb-20 md:pb-32 overflow-hidden"
    >
      {/* ── Video / Image Background ── */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: videoY }}
      >
        {/* HTML5 video — muted, autoplay, loop */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={content?.imageUrl || FALLBACK_IMAGE}
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        >
          <source src={videoUrl} type="video/mp4" />
          {/* Fallback image if video unsupported */}
          <Image
            src={content?.imageUrl || FALLBACK_IMAGE}
            alt="Professional business networking"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </video>

        {/* Teal gradient overlay — deep at top, fades to light at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F6F73]/90 via-[#2FA4A9]/70 to-[#F4F8F8]/95" />
        {/* Coral accent vignette top-right */}
        <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-[#FF7A59]/10 rounded-full blur-[120px] pointer-events-none" />
      </motion.div>

      {/* Bottom light teal fade */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#F4F8F8] to-transparent z-10 pointer-events-none" />

      {/* ── Content ── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col items-center text-center"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 px-4 py-1.5 border border-white/20 bg-white/10 backdrop-blur-md flex items-center gap-2 rounded-full"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7A59] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7A59]" />
          </span>
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-white/90 font-medium">
            {content?.badge ?? "Experience the Warmth. See the Vista"}
          </span>
        </motion.div>

        {/* Headline */}
        <BlurInText
          text={
            content?.title ??
            "Where Business Connections Turn Into Real Opportunities"
          }
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-md mb-6"
        />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 font-light"
        >
          {content?.subtitle ??
            "Join a curated network of founders, professionals, and businesses building meaningful partnerships."}
        </motion.p>

        {/* Glass panel CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-xl"
        >
          <GlassPanel variant="dark" accented className="px-8 py-7 flex flex-col items-center gap-6">
            {/* Inline stats */}
            <div className="flex items-center gap-6 md:gap-10">
              {heroStats.map((s, i) => {
                // Icon component mapping
                const IconComponent = s.icon === 'Users' ? Users : s.icon === 'Handshake' ? Handshake : Globe;
                return (
                  <React.Fragment key={i}>
                    <div className="flex items-center gap-2 text-white/90">
                      <span className="text-[#FF7A59]">
                        <IconComponent className="w-4 h-4" />
                      </span>
                      <span className="font-bold text-sm md:text-base">{s.value}</span>
                      <span className="text-xs text-white/55 hidden sm:inline">{s.label}</span>
                    </div>
                    {i < heroStats.length - 1 && (
                      <span className="h-4 w-px bg-white/15" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/10" />

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <Link href={content?.primaryCTA?.url ?? "/membership"}>
                <ShinyButton className="text-[11px] md:text-xs px-10 py-3.5 h-auto min-w-[160px]">
                  {content?.primaryCTA?.text ?? "Join Network"}
                </ShinyButton>
              </Link>
              <Link
                href={content?.secondaryCTA?.url ?? "/events"}
                className="group flex items-center gap-2 text-white/75 hover:text-white transition-colors text-[11px] md:text-xs font-medium"
              >
                {content?.secondaryCTA?.text ?? "Explore Events"}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </GlassPanel>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
