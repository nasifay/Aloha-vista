"use client";

import React from "react";
import { motion } from "framer-motion";
// import SiriOrb from '@/components/smoothui/siri-orb';
// import GlassSphere from '@/components/ui/GlassSphere';
import { cn } from "@/lib/utils";

interface AdvantageProps {
  title: string;
  className?: string;
  delay?: number;
}

const AdvantageCard = ({ title, className, delay = 0 }: AdvantageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative px-8 py-6 rounded-3xl border border-brand-primary-900/20 bg-brand-primary-900/5 backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] flex items-center justify-center min-w-[200px] overflow-hidden",
        className,
      )}
    >
      {/* Rotating Border Beam */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,#1e66f7_330deg,transparent_360deg)]"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Glass Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none z-0" />

      {/* Animated Shimmer on Hover */}
      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none z-0" />

      {/* Inner Glow/Highlight - Masks the rotating beam to only show at the edge */}
      <div className="absolute inset-[1px] rounded-[23px] bg-brand-primary-900/90 backdrop-blur-2xl pointer-events-none z-0" />
      <div className="absolute inset-[1px] rounded-[23px] border border-brand-primary-900/10 pointer-events-none z-0" />

      <span className="paragraph-sm text-brand-primary-900 font-medium tracking-[0.2em] uppercase z-10 drop-shadow-sm">
        {title}
      </span>
    </motion.div>
  );
};

const ConnectingLine = ({
  start,
  end,
  delay = 0,
}: {
  start: { x: number; y: number };
  end: { x: number; y: number };
  delay?: number;
}) => {
  const paths = [
    `M ${start.x} ${start.y} C ${(start.x + end.x) / 2} ${start.y}, ${(start.x + end.x) / 2} ${end.y}, ${end.x} ${end.y}`,
    `M ${start.x} ${start.y} C ${(start.x + end.x) / 2} ${start.y + 12}, ${(start.x + end.x) / 2} ${end.y - 12}, ${end.x} ${end.y}`,
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0"
      viewBox="0 0 1200 600"
    >
      {paths.map((path, i) => (
        <React.Fragment key={i}>
          {/* Static Shiny Line */}
          <motion.path
            d={path}
            stroke="url(#shiny-line-gradient)"
            strokeWidth="1"
            fill="none"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          />

          {/* Tiny Shiny Circle Particle */}
          <motion.circle
            r="3"
            fill="url(#particle-glow)"
            filter="url(#bloom)"
            initial={{ offsetDistance: "0%", opacity: 0 }}
            animate={{
              offsetDistance: ["0%", "100%"],
              opacity: [0, 1, 1, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2.2,
              delay: delay + i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 1.5,
            }}
            style={{
              offsetPath: `path("${path}")`,
            }}
          />
        </React.Fragment>
      ))}
    </svg>
  );
};

const Advantages = () => {
  return (
    <section className="relative w-full py-32 flex flex-col items-center justify-center overflow-hidden bg-white">
      {/* Centralized SVG Defs to avoid ID conflicts */}
      <svg className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <linearGradient
            id="shiny-line-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#1e66f7" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1e66f7" stopOpacity="0.4" />
          </linearGradient>
          <radialGradient id="particle-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="40%" stopColor="#1e66f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1e66f7" stopOpacity="0" />
          </radialGradient>
          <filter id="bloom">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
      </svg>

      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center mb-24 section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="section-label mb-6"
        >
          Advantages
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h2 text-brand-primary-900"
        >
          BLIH Ops-Strategic{" "}
          <span className="text-hero-gradient">Advantages</span>
        </motion.h2>
      </div>

      <div className="relative w-full max-w-6xl min-h-[500px] md:h-[600px] flex items-center justify-center px-4">
        {/* Central 3D Glass Sphere */}
        <div className="relative z-20 scale-75 md:scale-100 w-[300px] h-[300px]">
          {/* <GlassSphere size={1.2} speed={1} className="w-full h-full" /> */}
          <div className="absolute inset-0 rounded-full bg-brand-primary-500/20 blur-3xl -z-10 animate-pulse" />
        </div>

        {/* Advantage Cards - Absolute for Desktop, relative/flex for Mobile */}
        <div className="absolute inset-0 z-30 pointer-events-none hidden md:block">
          {/* Connecting Lines (Desktop only) - Start at Orb (600, 300), End at Cards */}
          <ConnectingLine
            start={{ x: 600, y: 300 }}
            end={{ x: 250, y: 120 }}
            delay={0.5}
          />{" "}
          {/* Top Left */}
          <ConnectingLine
            start={{ x: 600, y: 300 }}
            end={{ x: 950, y: 120 }}
            delay={0.7}
          />{" "}
          {/* Top Right */}
          <ConnectingLine
            start={{ x: 600, y: 300 }}
            end={{ x: 150, y: 330 }}
            delay={0.9}
          />{" "}
          {/* Mid Left */}
          <ConnectingLine
            start={{ x: 600, y: 300 }}
            end={{ x: 1050, y: 330 }}
            delay={1.1}
          />{" "}
          {/* Mid Right */}
          <ConnectingLine
            start={{ x: 600, y: 350 }} // Start slightly lower
            end={{ x: 600, y: 550 }} // End lower to reach the card
            delay={1.3}
          />{" "}
          {/* Bottom Center */}
          {/* Top Left */}
          <div className="absolute top-[10%] left-[10%] lg:left-[15%] pointer-events-auto">
            <AdvantageCard title="SYSTEM-DRIVEN" delay={0.2} />
          </div>
          {/* Top Right */}
          <div className="absolute top-[10%] right-[10%] lg:right-[15%] pointer-events-auto">
            <AdvantageCard title="SECURITY-FIRST" delay={0.3} />
          </div>
          {/* Mid Left */}
          <div className="absolute top-[45%] left-[0%] lg:left-[5%] pointer-events-auto">
            <AdvantageCard title="AI-POWERED" delay={0.4} />
          </div>
          {/* Mid Right */}
          <div className="absolute top-[45%] right-[0%] lg:right-[5%] pointer-events-auto">
            <AdvantageCard title="ISO-READY" delay={0.5} />
          </div>
          {/* Bottom Center */}
          <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 pointer-events-auto">
            <AdvantageCard title="SCALABLE" delay={0.6} />
          </div>
        </div>

        {/* Mobile View Layout */}
        <div className="flex flex-wrap justify-center gap-4 md:hidden z-30">
          <AdvantageCard
            title="SYSTEM-DRIVEN"
            delay={0.2}
            className="min-w-[160px] px-4 py-3"
          />
          <AdvantageCard
            title="SECURITY-FIRST"
            delay={0.3}
            className="min-w-[160px] px-4 py-3"
          />
          <AdvantageCard
            title="AI-POWERED"
            delay={0.4}
            className="min-w-[160px] px-4 py-3"
          />
          <AdvantageCard
            title="ISO-READY"
            delay={0.5}
            className="min-w-[160px] px-4 py-3"
          />
          <AdvantageCard
            title="SCALABLE"
            delay={0.6}
            className="min-w-[160px] px-4 py-3"
          />
        </div>
      </div>
    </section>
  );
};

export default Advantages;
