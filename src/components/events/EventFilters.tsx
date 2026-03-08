"use client";

import React from "react";
import { Search, Grid, List, Calendar, ChevronDown } from "lucide-react";
import GlassPanel from "@/components/ui/GlassPanel";
import { EVENT_CATEGORIES, EVENT_TYPES } from "@/lib/events-constants";

interface EventFiltersProps {
    filters: {
        search: string;
        category: string;
        type: string;
        startDate: string;
        endDate: string;
        view: "grid" | "list" | "calendar";
    };
    onFilterChange: (name: string, value: string) => void;
}

const EventFilters: React.FC<EventFiltersProps> = ({ filters, onFilterChange }) => {
    return (
        <section className="sticky top-20 z-40 py-6 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                <GlassPanel variant="light" className="p-2 md:p-3">
                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        {/* Search */}
                        <div className="flex-1 relative w-full lg:w-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search events..."
                                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:border-[#f48d60]/50 focus:ring-4 focus:ring-[#f48d60]/5 transition-all outline-none"
                                value={filters.search}
                                onChange={(e) => onFilterChange("search", e.target.value)}
                            />
                        </div>

                        {/* Dropdowns & Date */}
                        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                            <div className="relative flex-1 min-w-[140px]">
                                <select
                                    className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm appearance-none focus:bg-white focus:border-[#f48d60]/50 outline-none transition-all"
                                    value={filters.category}
                                    onChange={(e) => onFilterChange("category", e.target.value)}
                                >
                                    <option value="">All Categories</option>
                                    {EVENT_CATEGORIES.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                            </div>

                            <div className="relative flex-1 min-w-[140px]">
                                <select
                                    className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm appearance-none focus:bg-white focus:border-[#f48d60]/50 outline-none transition-all"
                                    value={filters.type}
                                    onChange={(e) => onFilterChange("type", e.target.value)}
                                >
                                    <option value="">All Types</option>
                                    {EVENT_TYPES.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                            </div>

                            <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl p-1">
                                <button
                                    className={`p-2 rounded-xl transition-all ${filters.view === "grid" ? "bg-white text-[#04f3fc] shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                                    onClick={() => onFilterChange("view", "grid")}
                                >
                                    <Grid className="w-4 h-4" />
                                </button>
                                <button
                                    className={`p-2 rounded-xl transition-all ${filters.view === "list" ? "bg-white text-[#04f3fc] shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                                    onClick={() => onFilterChange("view", "list")}
                                >
                                    <List className="w-4 h-4" />
                                </button>
                                <button
                                    className={`p-2 rounded-xl transition-all ${filters.view === "calendar" ? "bg-white text-[#04f3fc] shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                                    onClick={() => onFilterChange("view", "calendar")}
                                >
                                    <Calendar className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </GlassPanel>
            </div>
        </section>
    );
};

export default EventFilters;
