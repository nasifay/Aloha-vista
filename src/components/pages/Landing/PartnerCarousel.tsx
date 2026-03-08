"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface Partner {
    id: string;
    name: string;
    imageUrl: string;
}

interface PartnerCarouselProps {
    partners?: Partner[];
}

// Fallback partners if no data is passed
const fallbackPartners = [
    { id: "1", name: "TechBridge Solutions", imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80" },
    { id: "2", name: "Apex Capital Group", imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80" },
    { id: "3", name: "Meridian Ventures", imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80" },
    { id: "4", name: "Global Trade Hub", imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80" },
];

const PartnerLogo = ({ partner }: { partner: Partner }) => (
    <div className="flex-shrink-0 flex items-center justify-center group">
        <div className="relative w-24 h-12 grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110">
            <Image
                src={partner.imageUrl}
                alt={partner.name}
                fill
                className="object-contain"
            />
        </div>
    </div>
);

const PartnerCarousel = ({ partners = [] }: PartnerCarouselProps) => {
    const displayPartners = partners.length > 0 ? partners : fallbackPartners;
    // Triple it for extra smooth infinite scroll
    const tripled = [...displayPartners, ...displayPartners, ...displayPartners];

    return (
        <section className="relative py-20 bg-white overflow-hidden border-y border-slate-50">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="h-px w-8 bg-[#f48d60]" />
                        <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">
                            Our Strategic Network
                        </span>
                        <span className="h-px w-8 bg-[#f48d60]" />
                    </div>
                    <h2 className="text-2xl md:text-4xl font-bold text-[#0F6F73] tracking-tight">
                        Trusted by <span className="text-[#f48d60]">industry leaders</span> around the globe
                    </h2>
                </motion.div>

                {/* Carousel Rail */}
                <div className="relative">
                    {/* Masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

                    <div className="flex gap-12 animate-[scroll-logos_40s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap">
                        {tripled.map((partner, i) => (
                            <PartnerLogo key={`${partner.id}-${i}`} partner={partner} />
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-16"
                >
                    <Link
                        href="/partners"
                        className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold text-[#0F6F73]/60 hover:text-[#f48d60] transition-colors"
                    >
                        Explore Partnership Network
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default PartnerCarousel;
