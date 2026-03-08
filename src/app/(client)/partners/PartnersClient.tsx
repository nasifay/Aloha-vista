'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import GlassPanel from '@/components/ui/GlassPanel';
import Link from 'next/link';
import Image from 'next/image';
import {
    Handshake, Globe, Building2, Users, CheckCircle,
    ArrowRight, ArrowUpRight, Building, TrendingUp,
} from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';

interface PartnersClientProps {
    sections: Record<string, SectionContent>;
    partners: Array<{ id: string; name: string; imageUrl: string }>;
}

const HERO_IMAGE = 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1920&q=80';

const heroStats = [
    { value: '50+', label: 'Global Partners' },
    { value: '15+', label: 'Industries' },
    { value: '95%', label: 'Success Rate' },
];

const partnershipTypes = [
    {
        icon: Building2,
        title: 'Corporate Partnerships',
        description: 'Strategic alliances with established companies for market expansion, technology integration, and joint venture opportunities.',
        benefits: ['Access to exclusive business networks', 'Co-marketing and brand visibility', 'Joint event hosting', 'Priority partnership matching'],
        accent: '#0F6F73',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
    },
    {
        icon: TrendingUp,
        title: 'Investor Partnerships',
        description: 'Connect with venture capitalists, angel investors, and investment funds seeking qualified investment opportunities.',
        benefits: ['Curated investor introductions', 'Deal flow access and screening', 'Investment forum participation', 'Due diligence support'],
        accent: '#f48d60',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    },
    {
        icon: Globe,
        title: 'International Partnerships',
        description: 'Cross-border collaboration opportunities with businesses seeking global market entry and expansion.',
        benefits: ['International market access', 'Cultural exchange programs', 'Trade facilitation support', 'Global networking events'],
        accent: '#0F6F73',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
    },
];

const PartnersClient = ({ sections, partners }: PartnersClientProps) => {
    const heroContent = sections['hero'];
    const typesContent = sections['partnership-types'];
    const benefitsContent = sections['partner-benefits'];
    const ctaContent = sections['cta'];
    
    // Use section content image if available, otherwise use default
    const heroImageUrl = heroContent?.imageUrl || HERO_IMAGE;
    const heroImageAlt = heroContent?.imageAlt || 'Strategic business partnerships';

    const [activeType, setActiveType] = useState(0);

    const displayTypes = typesContent?.cards?.length
        ? typesContent.cards.map((card: any, i: number) => ({
            ...partnershipTypes[i] ?? partnershipTypes[0],
            title: card.title,
            description: card.description,
            benefits: card.benefits?.length ? card.benefits : partnershipTypes[i]?.benefits ?? [],
            image: card.imageUrl || partnershipTypes[i]?.image,
        }))
        : partnershipTypes;

    const benefits = benefitsContent?.tags?.length
        ? benefitsContent.tags
        : ['Verified business connections', 'Curated partnership opportunities', 'Exclusive event access', 'Professional matchmaking', 'Partnership facilitation', 'Growth acceleration support'];


    return (
        <main className="w-full min-h-screen bg-white">

            {/* ── HERO ── */}
            <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
                <Image src={heroImageUrl} alt={heroImageAlt} fill priority className="object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F6F73]/75 via-[#0F6F73]/60 to-white/90" />

                <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center pt-32 pb-20">
                    {/* Badge */}
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f48d60] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f48d60]" />
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-white/90 font-medium">
                            {heroContent?.badge ?? 'Strategic Partnerships'}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight drop-shadow-md"
                    >
                        {heroContent?.title ?? (
                            <>Building Success <span className="text-[#f48d60]">Together</span></>
                        )}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        {heroContent?.description ?? 'Connect with strategic partners, investors, and collaborators through our exclusive networking platform.'}
                    </motion.p>

                    {/* Glass stats + CTA panel */}
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="max-w-xl mx-auto">
                        <GlassPanel variant="dark" accented className="px-8 py-7 flex flex-col items-center gap-6">
                            <div className="flex items-center gap-8">
                                {heroStats.map((s, i) => (
                                    <React.Fragment key={i}>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-white">{s.value}</div>
                                            <div className="text-[10px] text-white/55 uppercase tracking-wider mt-0.5">{s.label}</div>
                                        </div>
                                        {i < heroStats.length - 1 && <span className="h-8 w-px bg-white/15" />}
                                    </React.Fragment>
                                ))}
                            </div>
                            <div className="w-full h-px bg-white/10" />
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <Link href={heroContent?.primaryCTA?.url ?? '/membership'}>
                                    <ShinyButton className="px-8 py-3">{heroContent?.primaryCTA?.text ?? 'Become a Partner'}</ShinyButton>
                                </Link>
                                <Link href="/contact" className="text-[11px] text-white/65 hover:text-white transition-colors font-medium flex items-center gap-1.5">
                                    Schedule Consultation <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </GlassPanel>
                    </motion.div>
                </div>
            </section>

            {/* ── PARTNERSHIP TYPES — Interactive Tabs ── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                    <div className="text-center mb-14">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <span className="h-px w-8 bg-[#f48d60]" />
                            <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">Partnership Opportunities</span>
                            <span className="h-px w-8 bg-[#f48d60]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight">
                            {typesContent?.title ?? 'Choose your partnership model'}
                        </h2>
                    </div>

                    {/* Tab buttons */}
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {displayTypes.map((type, i) => {
                            const Icon = type.icon;
                            return (
                                <button
                                    key={i}
                                    onClick={() => setActiveType(i)}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 ${activeType === i
                                        ? 'bg-[#0F6F73] text-white border-[#0F6F73] shadow-md'
                                        : 'bg-white text-[#0F6F73] border-slate-200 hover:border-[#0F6F73]/30'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {type.title}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active type detail */}
                    <AnimatePresence mode="wait">
                        {displayTypes.map((type, i) =>
                            activeType !== i ? null : (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -16 }}
                                    transition={{ duration: 0.35 }}
                                    className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden"
                                >
                                    {/* Image */}
                                    <div className="relative h-64 lg:h-full min-h-64">
                                        <Image src={type.image} alt={type.title} fill className="object-cover" />
                                        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${type.accent}99 0%, transparent 60%)` }} />
                                        <div className="absolute bottom-6 left-6">
                                            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ backgroundColor: type.accent }}>
                                                {type.title}
                                            </span>
                                        </div>
                                    </div>
                                    {/* Content */}
                                    <div className="p-8 lg:p-10">
                                        <p className="text-slate-500 text-sm leading-relaxed mb-8">{type.description}</p>
                                        <ul className="space-y-3">
                                            {type.benefits.map((b: string, j: number) => (
                                                <li key={j} className="flex items-start gap-3">
                                                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${type.accent}20` }}>
                                                        <CheckCircle className="w-3 h-3" style={{ color: type.accent }} />
                                                    </div>
                                                    <span className="text-sm text-[#0F6F73]/80">{b}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link href="/membership" className="inline-flex items-center gap-2 mt-8 text-sm font-bold" style={{ color: type.accent }}>
                                            Get started <ArrowUpRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.div>
                            )
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* ── WHY PARTNER ── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left */}
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="h-px w-8 bg-[#f48d60]" />
                                <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">Why Aloha Vista</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight mb-6">
                                {benefitsContent?.title ?? <>Why Partner with <span className="text-[#f48d60]">Aloha Vista?</span></>}
                            </h2>
                            <p className="text-slate-500 text-sm leading-relaxed mb-8">
                                {benefitsContent?.description ?? 'Our partnership program creates meaningful business connections that drive tangible results — a platform, tools, and network built for growth.'}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {benefits.map((b: string, i: number) => (
                                    <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f8fafc] border border-slate-100">
                                        <div className="w-5 h-5 rounded-full bg-[#f48d60]/15 flex items-center justify-center shrink-0">
                                            <CheckCircle className="w-3 h-3 text-[#f48d60]" />
                                        </div>
                                        <span className="text-xs text-[#0F6F73]/80 font-medium">{b}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right — application card */}
                        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <div className="bg-[#0F6F73] rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
                                <div className="absolute inset-0 opacity-[0.07] pointer-events-none [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
                                <div className="absolute top-0 right-0 w-40 h-40 bg-[#f48d60]/10 rounded-full blur-[60px] pointer-events-none" />
                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-2xl bg-[#f48d60]/20 flex items-center justify-center mb-6">
                                        <Handshake className="w-6 h-6 text-[#f48d60]" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">Partnership Application</h3>
                                    <p className="text-sm text-white/65 leading-relaxed mb-8">
                                        Ready to explore partnership opportunities? Join our network and gain access to exclusive collaboration opportunities with vetted businesses.
                                    </p>
                                    <div className="flex flex-col gap-3">
                                        <Link href="/membership">
                                            <ShinyButton className="w-full py-3.5">Apply for Partnership</ShinyButton>
                                        </Link>
                                        <Link href="/contact" className="inline-flex items-center justify-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors">
                                            Schedule a Consultation <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── OUR NETWORK — Live Seeded Data ── */}
            {partners && partners.length > 0 && (
                <section className="py-24 bg-white border-y border-slate-50">
                    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                        <div className="text-center mb-14">
                            <div className="flex items-center justify-center gap-2 mb-4">
                                <span className="h-px w-8 bg-[#f48d60]" />
                                <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">Our Growing Network</span>
                                <span className="h-px w-8 bg-[#f48d60]" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-[#0F6F73] tracking-tight">Meet our <span className="text-[#f48d60]">global partners</span></h2>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8">
                            {partners.map((partner) => (
                                <motion.div
                                    key={partner.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="group relative bg-[#f8fafc] border border-slate-100 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:border-[#f48d60]/30 transition-all duration-400"
                                >
                                    <div className="relative w-20 h-20 grayscale group-hover:grayscale-0 transition-all duration-500">
                                        <div className="absolute inset-0 bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden">
                                            <Image
                                                src={partner.imageUrl}
                                                alt={partner.name}
                                                fill
                                                className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                    </div>
                                    <span className="text-sm font-bold text-[#0F6F73] text-center opacity-80 group-hover:opacity-100 transition-opacity">
                                        {partner.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── FINAL CTA ── */}
            <section className="py-24 bg-[#0F6F73] relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.07] pointer-events-none [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#f48d60]/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="flex items-center justify-center gap-2 mb-5">
                            <span className="h-px w-6 bg-[#f48d60]" />
                            <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">Get Started</span>
                            <span className="h-px w-6 bg-[#f48d60]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-5">
                            {ctaContent?.title ?? <>Ready to <span className="text-[#f48d60]">Grow Together?</span></>}
                        </h2>
                        <p className="text-white/65 text-sm leading-relaxed mb-10">
                            {ctaContent?.description ?? 'Join our partnership program and connect with businesses, investors, and collaborators who can accelerate your growth.'}
                        </p>
                        <Link href={ctaContent?.primaryCTA?.url ?? '/membership'}>
                            <ShinyButton className="px-12 py-4 text-base">
                                {ctaContent?.primaryCTA?.text ?? 'Start Your Partnership Journey'}
                            </ShinyButton>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default PartnersClient;
