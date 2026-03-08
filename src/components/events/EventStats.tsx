"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Globe, TrendingUp } from "lucide-react";
import GlassPanel from "@/components/ui/GlassPanel";
import { AnimatedNumber } from "./AnimatedNumber";

const stats = [
    { value: 50, label: "Annual Events", suffix: "+", icon: Calendar },
    { value: 10000, label: "Attendees", suffix: "+", icon: Users },
    { value: 25, label: "Countries", suffix: "+", icon: Globe },
    { value: 95, label: "Satisfaction", suffix: "%", icon: TrendingUp },
];

const EventStats = () => {
    return (
        <section className="relative py-16 bg-white">
            {/* Subtle background decoration */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                            >
                                <GlassPanel variant="dark" accented className="p-6 md:p-8 flex flex-col items-center text-center group hover:scale-[1.02] transition-transform duration-300">
                                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5 group-hover:bg-[#f48d60]/20 transition-colors duration-300">
                                        <Icon className="w-6 h-6 text-[#f48d60]" />
                                    </div>
                                    <div className="text-2xl md:text-4xl font-bold text-white mb-2 font-display">
                                        <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <div className="text-[10px] md:text-xs font-bold text-white/50 uppercase tracking-[0.2em]">
                                        {stat.label}
                                    </div>

                                    {/* Bottom accent glow */}
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#f48d60]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </GlassPanel>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default EventStats;
