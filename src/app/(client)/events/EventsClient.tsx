'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import GlassPanel from '@/components/ui/GlassPanel';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Info } from 'lucide-react';
import type { SectionContent } from '@/lib/page-content-schema';

import EventStats from '@/components/events/EventStats';
import EventFilters from '@/components/events/EventFilters';
import EventCard from '@/components/events/EventCard';
import EventCalendar from '@/components/events/EventCalendar';
import RegistrationModal from '@/components/events/RegistrationModal';

interface EventsClientProps {
    sections: Record<string, SectionContent>;
    initialEvents: any[];
}

const HERO_IMAGE = 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1920&q=80';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const EventsClient = ({ sections, initialEvents }: EventsClientProps) => {
    const heroContent = sections['hero'];
    
    // Use section content image if available, otherwise use default
    const heroImageUrl = heroContent?.imageUrl || HERO_IMAGE;
    const heroImageAlt = heroContent?.imageAlt || 'Exclusive networking event';
    // const featuredContent = sections['featured-events']; // Optional if we want to use CMS title for featured section

    const [filters, setFilters] = useState({
        search: '',
        category: '',
        type: '',
        startDate: '',
        endDate: '',
        view: 'grid' as 'grid' | 'list' | 'calendar'
    });

    const [isRegModalOpen, setIsRegModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<any>(null);

    const handleRegisterClick = (event: any) => {
        setSelectedEvent(event);
        setIsRegModalOpen(true);
    };

    const handleFilterChange = (name: string, value: string) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const events = useMemo(() => {
        return initialEvents.map(e => ({
            ...e,
            id: e._id,
            dateObj: new Date(e.startDate),
            // Format date string for display if needed differently from the direct ISO
            date: new Date(e.startDate).toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
            })
        }));
    }, [initialEvents]);

    const filteredEvents = useMemo(() => {
        return events.filter(event => {
            const matchesSearch = event.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                event.description.toLowerCase().includes(filters.search.toLowerCase());
            const matchesCategory = !filters.category || event.category === filters.category;
            const matchesType = !filters.type || event.type === filters.type;
            return matchesSearch && matchesCategory && matchesType;
        });
    }, [events, filters]);

    const featuredEvents = filteredEvents.filter(e => e.featured);
    const regularEvents = filteredEvents.filter(e => !e.featured);

    return (
        <main className="w-full min-h-screen bg-white">
            {/* ── HERO SECTION ── */}
            <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
                <Image src={heroImageUrl} alt={heroImageAlt} fill priority className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F6F73]/80 via-[#0F6F73]/60 to-white/90" />
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-32 pb-20 text-center">
                    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-4xl mx-auto">
                        <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f48d60] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f48d60]" />
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.25em] text-white/90 font-medium">{heroContent?.badge ?? 'Exclusive Networking'}</span>
                        </motion.div>
                        <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8 leading-tight">
                            {heroContent?.title ? <span dangerouslySetInnerHTML={{ __html: heroContent.title.replace('\n', '<br />') }} /> : <>Premium Networking <span className="text-[#f48d60]">Events</span></>}
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed">
                            {heroContent?.description ?? 'Connect with industry leaders at exclusive events designed to foster strategic partnerships and drive business growth.'}
                        </motion.p>
                        <motion.div variants={itemVariants} className="max-w-xl mx-auto">
                            <GlassPanel variant="dark" accented className="px-8 py-8">
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                    <ShinyButton
                                        onClick={() => document.getElementById('events-content')?.scrollIntoView({ behavior: 'smooth' })}
                                        className="px-10 py-4 text-base w-full sm:w-auto"
                                    >
                                        View Upcoming Events
                                    </ShinyButton>
                                    <Link href="/membership" className="group flex items-center gap-2 text-sm font-bold text-white/80 hover:text-[#f48d60] transition-colors">
                                        Become a Partner <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </GlassPanel>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ── STATISTICS SECTION ── */}
            <EventStats />

            {/* ── FILTERS & CONTENT ── */}
            <div id="events-content" className="scroll-mt-20">
                <EventFilters filters={filters} onFilterChange={handleFilterChange} />

                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                        <AnimatePresence mode="wait">
                            {filters.view === 'calendar' ? (
                                <motion.div key="calendar" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                                    <EventCalendar
                                        events={events.map(e => ({ ...e, date: e.dateObj }))}
                                        onRegister={handleRegisterClick}
                                    />
                                </motion.div>
                            ) : (
                                <motion.div key="grid-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-16">
                                    {/* Featured section header */}
                                    {featuredEvents.length > 0 && !filters.search && (
                                        <div className="space-y-8">
                                            <div className="flex items-center gap-4">
                                                <h2 className="text-2xl font-bold text-[#0F6F73]">Featured Events</h2>
                                                <div className="h-px flex-1 bg-slate-200" />
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                {featuredEvents.map(event => (
                                                    <EventCard
                                                        key={event.id}
                                                        event={event}
                                                        variant="featured"
                                                        onRegister={handleRegisterClick}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Regular events header */}
                                    <div className="space-y-8">
                                        <div className="flex items-center gap-4">
                                            <h2 className="text-2xl font-bold text-[#0F6F73]">
                                                {filters.search ? `Search results for "${filters.search}"` : 'Upcoming Events'}
                                            </h2>
                                            <div className="h-px flex-1 bg-slate-200" />
                                        </div>

                                        {filteredEvents.length > 0 ? (
                                            <div className={filters.view === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" : "flex flex-col gap-6"}>
                                                {regularEvents.map(event => (
                                                    <EventCard
                                                        key={event.id}
                                                        event={event}
                                                        variant={filters.view === 'calendar' ? 'grid' : filters.view}
                                                        onRegister={handleRegisterClick}
                                                    />
                                                ))}
                                                {/* If search active, show featured here too but as regular cards */}
                                                {filters.search && featuredEvents.map(event => (
                                                    <EventCard
                                                        key={event.id}
                                                        event={event}
                                                        variant={filters.view === 'calendar' ? 'grid' : filters.view}
                                                        onRegister={handleRegisterClick}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                                    <Info className="w-6 h-6 text-slate-300" />
                                                </div>
                                                <h3 className="text-lg font-bold text-[#0F6F73] mb-2">No events found</h3>
                                                <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </section>
            </div>

            {/* ── FINAL CTA SECTION ── */}
            <section className="py-24 bg-[#0F6F73] relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.07] pointer-events-none [background-image:radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#f48d60]/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="flex items-center justify-center gap-2 mb-5">
                            <span className="h-px w-6 bg-[#f48d60]" />
                            <span className="text-[10px] font-bold text-[#f48d60] uppercase tracking-[0.25em]">Join the Movement</span>
                            <span className="h-px w-6 bg-[#f48d60]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-5">
                            Ready to <span className="text-[#f48d60]">Join Our Network?</span>
                        </h2>
                        <p className="text-white/65 text-sm leading-relaxed mb-10">
                            Become a verified member and access exclusive networking events, partnership opportunities, and business development resources.
                        </p>
                        <Link href="/membership">
                            <ShinyButton className="px-12 py-4 text-base">Start Your Membership Journey</ShinyButton>
                        </Link>
                    </motion.div>
                </div>
            </section>

            <RegistrationModal
                isOpen={isRegModalOpen}
                onClose={() => setIsRegModalOpen(false)}
                event={selectedEvent}
            />
        </main>
    );
};

export default EventsClient;
