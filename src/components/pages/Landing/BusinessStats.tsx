"use client";

import React, { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate, useScroll, useTransform } from 'framer-motion';
import { Users, Handshake, CalendarCheck, Globe, ArrowUpRight, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import GlassPanel from '@/components/ui/GlassPanel';
import { BlurInText } from '@/components/ui/blur-in-text';

interface StatItem {
    value: number;
    suffix: string;
    label: string;
    sublabel: string;
    icon: React.ElementType;
    trend?: number;
}

const stats: StatItem[] = [
    { value: 10000, suffix: '+', label: 'Network Members', sublabel: 'Verified professionals', icon: Users },
    { value: 500, suffix: '+', label: 'Partnerships Formed', sublabel: 'Successful collaborations', icon: Handshake },
    { value: 200, suffix: '+', label: 'Events Per Year', sublabel: 'Curated networking events', icon: CalendarCheck },
    { value: 50, suffix: '+', label: 'Countries Reached', sublabel: 'Global business network', icon: Globe },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const count = useMotionValue(0);
    const rounded = useSpring(count, { stiffness: 70, damping: 25 });

    useEffect(() => {
        if (inView) animate(count, value, { duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] });
    }, [inView, count, value]);

    useEffect(() => {
        return rounded.on("change", (v) => {
            if (ref.current) {
                ref.current.textContent =
                    value >= 1000
                        ? `${Math.floor(v / 1000).toLocaleString()}K${suffix}`
                        : `${Math.floor(v)}${suffix}`;
            }
        });
    }, [rounded, value, suffix]);

    return <span ref={ref} className="tabular-nums font- tracking-tight">0{suffix}</span>;
}

const StatCard = ({ stat, index }: { stat: StatItem; index: number }) => {
    const Icon = stat.icon;
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="group relative">
            <GlassPanel
                variant="light"
                accented
                className="p-6 h-full cursor-default transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
            >
                {/* Animated gradient background */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#f48d60]/5 via-transparent to-[#0F6F73]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col gap-6">
                    {/* Header with icon */}
                    <div className="flex items-start justify-start">
                        <motion.div 
                            initial={{ rotate: 0 }}
                            whileHover={{ rotate: 5 }}
                            transition={{ duration: 0.3 }}
                            className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#f48d60]/20 to-[#f48d60]/10 group-hover:from-[#f48d60]/30 group-hover:to-[#f48d60]/20 transition-all duration-300"
                        >
                            <Icon className="w-7 h-7 text-[#f48d60]" />
                        </motion.div>
                    </div>

                    {/* Main content */}
                    <div className="space-y-3">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 + 0.2 }}
                            className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-[#0F6F73] to-[#f48d60] bg-clip-text text-transparent tracking-tight leading-none"
                        >
                            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                        </motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 + 0.3 }}
                            className="space-y-1"
                        >
                            <div className="text-lg font-bold text-gray-900">{stat.label}</div>
                            <div className="text-sm text-gray-600">{stat.sublabel}</div>
                        </motion.div>
                    </div>

                    {/* Progress indicator */}
                    <motion.div 
                        initial={{ width: "0%" }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.5, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="h-1 bg-gradient-to-r from-[#f48d60]/50 to-[#f48d60] rounded-full"
                    />
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 rounded-2xl bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </GlassPanel>
        </motion.div>
    );
};

const BusinessStats = () => {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
            {/* Background decorations */}
            <motion.div 
                style={{ y, opacity }}
                className="absolute inset-0 pointer-events-none"
            >
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#0F6F73]/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#0F6F73]/10 rounded-full blur-[120px]" />
                <div className="absolute inset-0 opacity-[0.03] [background-image:radial-gradient(circle,#0F6F73_1px,transparent_1px)] [background-size:40px_40px]" />
            </motion.div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
                {/* Hero-like header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    {/* Status badge */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-[#f48d60]/20 bg-[#f48d60]/5 backdrop-blur-sm"
                    >
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f48d60] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f48d60]" />
                        </div>
                        <span className="text-xs font-bold text-[#f48d60] uppercase tracking-[0.2em]">Proven Impact</span>
                    </motion.div>

                    {/* Main headline */}
                    <BlurInText
                        text="Connecting Businesses Across the Globe"
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
                    />

                    {/* Subheadline */}
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                    >
                            Join a thriving network of professionals creating meaningful partnerships and driving global business growth
                        </motion.p>

                    {/* CTA */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="mt-10"
                    >
                        <Link 
                            href="/membership"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#0F6F73] to-[#0F6F73]/90 text-white font-semibold rounded-2xl hover:from-[#0F6F73]/90 hover:to-[#0F6F73] transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group"
                        >
                            Join the Network
                            <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Stats grid */}
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8"
                >
                    {stats.map((stat, i) => (
                        <StatCard key={i} stat={stat} index={i} />
                    ))}
                </motion.div>

                {/* Bottom accent */}
                <motion.div 
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="mt-20 h-px bg-gradient-to-r from-transparent via-[#f48d60]/50 to-transparent"
                    style={{ transformOrigin: "center" }}
                />
            </div>
        </section>
    );
};

export default BusinessStats;
