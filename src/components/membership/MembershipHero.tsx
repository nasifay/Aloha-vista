'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1920&q=80';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const MembershipHero = ({
    title,
    description,
    heroContent,
}: {
    title?: React.ReactNode;
    description?: string;
    heroContent?: any;
}) => {
    // Use section content image if available, otherwise use default
    const heroImageUrl = heroContent?.imageUrl || HERO_IMAGE;
    const heroImageAlt = heroContent?.imageAlt || 'Business Investors';
    return (
        <section className="relative min-h-[85vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Image
                    src={heroImageUrl}
                    alt={heroImageAlt}
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F6F73]/85 via-[#0F6F73]/70 to-white/90" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F6F73]/90 via-transparent to-[#0F6F73]/50" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
                <motion.div
                    className="flex flex-col items-center text-center max-w-5xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Badge */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f48d60] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f48d60]" />
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-white font-bold">
                            Investors
                        </span>
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.2] mb-8 tracking-tight"
                        variants={itemVariants}
                    >
                        {title || (
                            <>
                                Elevate Your <span className="text-[#f48d60]">Business</span> Network
                            </>
                        )}
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-white/90 leading-relaxed font-light max-w-3xl mb-12"
                        variants={itemVariants}
                    >
                        {description || 'Join our exclusive network of verified investors and access premium networking events designed to accelerate your growth.'}
                    </motion.p>
                </motion.div>
            </div>

            {/* Modern Gradient Accents */}
            <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </section>
    );
};

export default MembershipHero;
