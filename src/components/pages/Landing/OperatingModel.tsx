"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import {
  Search,
  FlaskConical,
  Users,
  ClipboardCheck,
  TrendingUp,
  Zap,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import type { SectionContent } from "@/lib/page-content-schema";

const fallbackSteps = [
  {
    id: "01",
    title: "Discovery",
    description:
      "We map workflows, define SLA tiers, and identify automation layers.",
    icon: <Search className="w-6 h-6" />,
  },
  {
    id: "02",
    title: "Pilot",
    description:
      "A controlled deployment validates cost, performance, and SLA adherence.",
    icon: <FlaskConical className="w-6 h-6" />,
  },
  {
    id: "03",
    title: "Dedicated Pod",
    description: "Operators, QA, and pod lead structured around your workflow.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    id: "04",
    title: "SLA Delivery",
    description: "Tiered response system. Measured and reported.",
    icon: <ClipboardCheck className="w-6 h-6" />,
  },
  {
    id: "05",
    title: "Optimize & Scale",
    description:
      "Automation deepens. Capacity expands. Structure remains intact.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
];

const fallbackStats = [
  { value: "85%", label: "Partnership Success Rate" },
  { value: "92%", label: "Member Satisfaction" },
  { value: "500+", label: "Strategic Connections Made" },
  { value: "30-Day", label: "Event-to-Partnership Conversion" },
];

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();

    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, [query]);

  return matches;
};

const OperatingModel = ({ content }: { content?: SectionContent }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const getStepIcon = (name: string) => {
    switch (name) {
      case "Search":
        return <Search className="w-6 h-6" />;
      case "FlaskConical":
        return <FlaskConical className="w-6 h-6" />;
      case "Users":
        return <Users className="w-6 h-6" />;
      case "ClipboardCheck":
        return <ClipboardCheck className="w-6 h-6" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Search className="w-6 h-6" />;
    }
  };

  const activeSteps = content?.steps?.length
    ? content.steps.map((s: any, i: number) => ({
        id: `0${i + 1}`,
        title: s.title,
        description: s.description,
        icon: getStepIcon(s.icon),
      }))
    : fallbackSteps;

  const activeStats = content?.stats?.length
    ? content.stats.map((s: any) => ({ value: s.value, label: s.label }))
    : fallbackStats;

  const isStacked = useMediaQuery("(max-width: 1023px)");
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={containerRef} className="relative bg-white lg:h-[400vh]">
      {/* Sticky Wrapper */}
      <div className="lg:sticky lg:top-0 lg:h-screen flex items-center lg:overflow-hidden">
        {/* Background Grids */}
        <div className="absolute inset-0 z-0">
          <div className="absolute right-0 top-0 w-3/4 h-full bg-[linear-gradient(to_left,rgba(30,102,247,0.02)_1px,transparent_1px)] bg-[size:4rem_100%] pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-full h-1/2 bg-[linear-gradient(to_top,rgba(30,102,247,0.02)_1px,transparent_1px)] bg-[size:100%_4rem] pointer-events-none" />
          {/* Radial Glow */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary-500/5 rounded-full blur-[120px] pointer-events-none" />
        </div>

        <div className="section-container w-full relative z-10 py-12 md:py-20 lg:py-0 lg:h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center w-full">
            {/* Left Column: Content */}
            <div className="lg:col-span-5 flex flex-col justify-center py-10 lg:py-0">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="section-label mb-6 self-start"
              >
                {content?.badge ?? "WHO WE ARE"}
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="h2 text-brand-primary-900 mb-6"
              >
                {content?.title ? (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: content.title.replace("\n", "<br />"),
                    }}
                  />
                ) : (
                  <>
                    We Built the Professional <br />
                    <span className="text-hero-gradient">
                      Network We Wished Existed
                    </span>
                  </>
                )}
              </motion.h2>

              {content?.description ? (
                content.description.split("\n").map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                    className="paragraph-sm md:paragraph-lg text-brand-primary-900/60 mb-6 max-w-xl"
                  >
                    {line}
                  </motion.p>
                ))
              ) : (
                <>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="paragraph-sm md:paragraph-lg text-brand-primary-900/60 mb-6 max-w-xl"
                  >
                    Aloha Vista was born from a simple observation: most
                    networking events create noise, not connections. We give you
                    a system — powered by strategic curation, staffed by
                    professional event managers, and backed by verified
                    membership standards.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 }}
                    className="paragraph-sm md:paragraph-lg text-brand-primary-900/60 mb-6 max-w-xl"
                  >
                    We combine exclusive event access, partnership facilitation,
                    and business relationship management under one platform — so
                    you don't need multiple networking strategies, scattered
                    contacts, and wasted effort. Just one intelligent networking
                    system that creates meaningful business relationships.
                  </motion.p>
                </>
              )}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <Link
                  href={"/about-us"}
                  className="group inline-flex items-center gap-3 text-brand-primary-400 font-medium hover:text-brand-primary-900 transition-colors"
                >
                  <span className="uppercase tracking-wider text-[10px] md:text-sm">
                    Learn More About Us
                  </span>
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              {/* Proof Bar */}
              <div className="grid grid-cols-2 gap-4 md:gap-6 p-5 md:p-6 bg-white/[0.03] border border-brand-primary-900/10 rounded-[2rem]">
                {activeStats.map((stat: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    <div className="text-xl md:text-2xl font-bold text-brand-primary-900 mb-0.5">
                      {stat.value}
                    </div>
                    <div className="text-[9px] md:text-[10px] uppercase tracking-wider text-brand-primary-900/50 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: The Reel */}
            <div className="lg:col-span-7 relative lg:h-[500px] flex flex-col items-center justify-center overflow-visible w-full">
              {/* Central Focus Line indicator */}
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-primary-500/20 to-transparent -translate-y-1/2 z-0 hidden lg:block" />

              <div className="relative w-full max-w-xl perspective-1000 lg:pb-0 pb-10">
                {activeSteps.map((step: any, index: number) => (
                  <StepCard
                    key={step.id}
                    step={step}
                    index={index}
                    total={activeSteps.length}
                    progress={scrollYProgress}
                    isStacked={isStacked}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StepCard = ({
  step,
  index,
  total,
  progress,
  isStacked,
}: {
  step: any;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isStacked: boolean;
}) => {
  if (isStacked) {
    return (
      <div className="relative w-full mb-4 last:mb-0">
        <div className="relative p-6 md:p-8 rounded-[2rem] border border-brand-primary-900/10 bg-brand-primary-900/80 backdrop-blur-xl overflow-hidden">
          <div className="absolute inset-0 bg-brand-primary-500/5 pointer-events-none" />

          <div className="flex items-center gap-6">
            <div className="shrink-0 flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono text-brand-primary-900/50 uppercase tracking-widest">
                STEP
              </span>
              <span className="text-2xl font-bold font-mono text-brand-primary-900">
                {step.id}
              </span>
            </div>

            <div className="h-10 w-[1px] bg-brand-primary-900/10" />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-brand-primary-400">{step.icon}</div>
                <h3 className="text-base font-semibold text-brand-primary-900 truncate">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs text-brand-primary-900/60 line-clamp-2 leading-relaxed">
                {step.description}
              </p>
            </div>

            <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full border border-brand-primary-500/30 text-brand-primary-500">
              <Zap className="w-4 h-4 fill-current" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeIndex = useTransform(progress, [0, 1], [0, total - 1]);
  const distance = useTransform(activeIndex, (v) => Math.abs(v - index));

  const scale = useTransform(distance, [0, 0.3, 2], [1.1, 1.1, 0.8]);
  const opacity = useTransform(distance, [0, 0.3, 0.8, 2], [1, 1, 0.5, 0]);
  const y = useTransform(activeIndex, (v) => (index - v) * 120);

  const borderOpacity = useTransform(distance, [0, 0.3, 0.5], [0.5, 0.5, 0]);
  const bgOpacity = useTransform(distance, [0, 0.3, 0.5], [0.1, 0.1, 0]);
  const blur = useTransform(distance, [0, 0.3, 1], [0, 0, 4]);

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity,
        zIndex: useTransform(distance, (d) => 10 - Math.round(d)),
        filter: useTransform(blur, (b) => `blur(${b}px)`),
      }}
      className="absolute top-1/2 left-0 right-0 -translate-y-1/2"
    >
      <motion.div
        className="relative p-6 md:p-8 rounded-[2rem] border border-brand-primary-900/10 bg-brand-primary-900/80 backdrop-blur-xl overflow-hidden group transition-colors duration-500"
        style={{
          borderColor: useTransform(
            borderOpacity,
            (o) => `rgba(30,102,247,${o})`,
          ),
          backgroundColor: useTransform(
            bgOpacity,
            (o) => `rgba(30,102,247,${o})`,
          ),
        }}
      >
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 bg-brand-primary-500/5 pointer-events-none"
        />

        <div className="flex items-center gap-6">
          <div className="shrink-0 flex flex-col items-center gap-1">
            <span className="text-[10px] font-mono text-brand-primary-900/50 uppercase tracking-widest">
              STEP
            </span>
            <span className="text-2xl font-bold font-mono text-brand-primary-900">
              {step.id}
            </span>
          </div>

          <div className="h-10 w-[1px] bg-brand-primary-900/10" />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                style={{
                  color: useTransform(
                    distance,
                    [0, 0.3, 0.5],
                    ["#3b82f6", "#3b82f6", "#94a3b8"],
                  ),
                }}
                className="transition-colors duration-300"
              >
                {step.icon}
              </motion.div>
              <h3 className="text-base font-semibold text-brand-primary-900 truncate">
                {step.title}
              </h3>
            </div>
            <p className="text-xs text-brand-primary-900/60 line-clamp-2 leading-relaxed">
              {step.description}
            </p>
          </div>

          <motion.div
            style={{
              opacity: useTransform(distance, [0, 0.3, 0.5], [1, 1, 0]),
            }}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full border border-brand-primary-500/30 text-brand-primary-500"
          >
            <Zap className="w-4 h-4 fill-current" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default OperatingModel;
