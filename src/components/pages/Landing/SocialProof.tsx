"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { getSocialProofAction } from "@/app/actions/member-stories";
import Image from "next/image";

interface Testimonial {
    quote: string;
    name: string;
    title: string;
    company: string;
    initials: string;
    avatarUrl?: string;
}

const fallbackTestimonials: Testimonial[] = [
    {
        quote:
            "Aloha Vista opened doors I never thought possible. Within three months of joining, we secured two strategic partnerships that have completely transformed our growth trajectory.",
        name: "Sarah Chen",
        title: "CEO",
        company: "TechBridge Solutions",
        initials: "SC",
    },
    {
        quote:
            "The quality of professionals in this network is unmatched. Every event I've attended has led to meaningful conversations and, more importantly, real business outcomes.",
        name: "Marcus Williams",
        title: "Managing Director",
        company: "Apex Capital Group",
        initials: "MW",
    },
    {
        quote:
            "From our first event to closing a seven-figure partnership deal — Aloha Vista compressed what would have taken years of cold outreach into just six months.",
        name: "Amara Okonkwo",
        title: "Founder",
        company: "Meridian Ventures",
        initials: "AO",
    },
];

const SocialProof = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const result = await getSocialProofAction();
                if (result.success && result.data) {
                    const formattedTestimonials = result.data
                        .filter((t): t is Exclude<typeof t, null> => t !== null && t.kind === 'text')
                        .slice(0, 6)
                        .map(t => ({
                            quote: t.text,
                            name: t.name,
                            title: t.role.split(',')[0] || t.role,
                            company: t.role.split(',')[1]?.trim() || '',
                            initials: t.name.split(' ').map((n: string) => n[0]).join('').toUpperCase(),
                            avatarUrl: t.avatarUrl
                        }));
                    setTestimonials(formattedTestimonials);
                } else {
                    console.error('Error fetching testimonials:', result.error);
                    // Fallback to hardcoded testimonials if API fails
                    setTestimonials(fallbackTestimonials);
                }
            } catch (error) {
                console.error('Error fetching testimonials:', error);
                // Fallback to hardcoded testimonials if API fails
                setTestimonials(fallbackTestimonials);
            } finally {
                setLoading(false);
            }
        };

        fetchTestimonials();
    }, []);

    const shouldScroll = testimonials.length > 3;
    const scrollContainerClass = shouldScroll 
        ? "flex gap-6 overflow-x-auto scrollbar-hide pb-4 md:pb-0" 
        : "grid grid-cols-1 md:grid-cols-3 gap-8";

    if (loading) {
        return (
            <section className="relative py-24 bg-[#f8fafc] overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#f48d60]" />
                    </div>
                </div>
            </section>
        );
    }
    return (
        <section className="relative py-24 bg-[#f8fafc] overflow-hidden">
            {/* Top border accent */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0F6F73]/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-2 mb-4"
                    >
                        <span className="h-px w-8 bg-[#f48d60]" />
                        <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">
                            Member Stories
                        </span>
                        <span className="h-px w-8 bg-[#f48d60]" />
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight"
                    >
                        What our members say
                    </motion.h2>
                </div>

                {/* Testimonials Container */}
                <div className={scrollContainerClass}>
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                            className={`relative flex flex-col bg-white rounded-3xl p-8 shadow-sm border border-[#0F6F73]/5 hover:shadow-md hover:border-[#0F6F73]/15 transition-all duration-500 group ${
                                shouldScroll ? 'min-w-[320px] md:min-w-[350px] flex-shrink-0' : ''
                            }`}
                        >
                            {/* Orange accent top bar */}
                            <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-[#f48d60] to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Quote icon */}
                            <Quote className="w-8 h-8 text-[#f48d60]/40 mb-6 shrink-0" />

                            {/* Quote text */}
                            <p className="text-[#0F6F73]/80 text-sm leading-relaxed flex-grow mb-8 italic">
                                &ldquo;{t.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4 pt-6 border-t border-[#0F6F73]/5">
                                {/* Avatar */}
                                {t.avatarUrl ? (
                                    <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
                                        <Image
                                            src={t.avatarUrl}
                                            alt={t.name}
                                            width={44}
                                            height={44}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-11 h-11 rounded-full bg-[#0F6F73] flex items-center justify-center text-white text-sm font-bold shrink-0">
                                        {t.initials}
                                    </div>
                                )}
                                <div>
                                    <div className="text-sm font-bold text-[#0F6F73]">{t.name}</div>
                                    <div className="text-xs text-[#0F6F73]/50">
                                        {t.title}{t.company && `, ${t.company}`}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
