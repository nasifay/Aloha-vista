'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import Link from 'next/link';
import type { SectionContent } from '@/lib/page-content-schema';

interface CTASectionProps {
  headline?: React.ReactNode;
  body?: React.ReactNode;
  buttonText?: string;
  showGuide?: boolean;
  content?: SectionContent;
}

const CTASection = ({
  headline,
  body,
  buttonText,
  showGuide = true,
  content,
}: CTASectionProps) => {
  // Use manual props if provided, otherwise fallback to content from CMS
  const displayHeadline = headline || (content?.title ? <span dangerouslySetInnerHTML={{ __html: content.title }} /> : (
    <>
      Ready to Finally Create <br className="hidden md:block" />
      <span className="text-hero-gradient">Strategic Business Connections?</span>
    </>
  ));

  const displayBody = body || content?.description || (
    <>
      Start with a verified membership and access exclusive networking events that bring together vetted professionals, industry leaders, and decision-makers. Build meaningful partnerships that drive sustainable growth.
    </>
  );

  const displayButtonText = buttonText || content?.primaryCTA?.text || 'Join Network';

  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.3, 0.8]);

  return (
    <section
      ref={containerRef}
      className="relative pt-16 pb-28 md:pt-24 md:pb-32 px-4 md:px-8 flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none [background-image:radial-gradient(circle,#0F6F73_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* Background Glows */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0F6F73]/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="section-container w-full relative z-10">
        <motion.div
          style={{ scale, opacity }}
          className="relative overflow-hidden border border-[#0F6F73]/5 bg-[#0F6F73]/[0.02] backdrop-blur-2xl p-12 md:p-20 text-center group rounded-[2.5rem] md:rounded-[4rem] shadow-2xl shadow-slate-200/50"
        >
          {/* Internal Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-primary-500/[0.02] via-transparent to-transparent pointer-events-none" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h2 text-[#0F6F73] mb-8"
          >
            {displayHeadline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="paragraph-lg text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            {displayBody}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center gap-8"
          >
            <Link href={content?.primaryCTA?.url || "/membership"}>
              <ShinyButton className="px-12 py-5 text-base md:text-lg min-w-[260px] bg-[#0F6F73] text-white hover:bg-[#0F6F73]/90">
                {displayButtonText}
              </ShinyButton>
            </Link>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
