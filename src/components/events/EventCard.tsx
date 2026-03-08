'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight, Star } from 'lucide-react';
import ShinyButton from '@/components/ui/ShinyButton';

interface EventCardProps {
  event: {
    id: number | string;
    title: string;
    date: string;
    location: string;
    type: string;
    attendees: number;
    description: string;
    featured?: boolean;
    imageUrl?: string;
  };
  variant?: 'grid' | 'list' | 'featured';
  className?: string;
  onRegister?: (event: any) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, variant = 'grid', className, onRegister }) => {
  const isFeatured = variant === 'featured' || event.featured;
  const fallbackImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';

  const handleRegister = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onRegister) onRegister(event);
  };

  if (variant === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className={`group flex flex-col md:flex-row gap-6 bg-white border border-slate-100 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 ${className || ''}`}
      >
        <div className="relative w-full md:w-48 h-40 rounded-xl overflow-hidden shrink-0">
          <img src={event.imageUrl || fallbackImage} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute top-2 left-2 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-[#0F6F73] uppercase tracking-wider">
            {event.type}
          </div>
        </div>
        <div className="flex flex-col justify-center flex-1">
          <h3 className="text-lg font-bold text-[#0F6F73] mb-2 group-hover:text-[#f48d60] transition-colors">{event.title}</h3>
          <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-3">
            <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{event.date}</div>
            <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{event.location}</div>
            <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{event.attendees}+</div>
          </div>
          <p className="text-sm text-slate-500 line-clamp-2 mb-4">{event.description}</p>
          <button
            onClick={handleRegister}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f48d60] hover:underline"
          >
            Register Now <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="initial"
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover="hover"
      className={`group relative overflow-hidden rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-2xl ${isFeatured ? 'md:col-span-2 aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/4]'} ${className || ''}`}
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0">
        <img src={event.imageUrl || fallbackImage} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F6F73] via-[#0F6F73]/60 via-[#2FA4A9]/30 to-transparent" />
      </div>

      {/* Badges */}
      <div className="absolute top-6 left-6 flex gap-2 z-10">
        {event.featured && (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#f48d60] text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </div>
        )}
        <div className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
          {event.type}
        </div>
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
        <div className="relative h-full flex flex-col justify-end overflow-hidden">

          {/* Title Wrapper - Moves from bottom (above button) to middle */}
          <motion.div
            variants={{
              initial: { y: 0 },
              hover: { y: isFeatured ? "-200%" : "-250%" }
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 z-20"
          >
            <h3 className={`font-bold tracking-tight group-hover:text-[#f48d60] transition-colors ${isFeatured ? 'text-2xl md:text-3xl lg:text-4xl' : 'text-xl'}`}>
              {event.title}
            </h3>
          </motion.div>

          {/* Details Box - Fades in on hover and takes central position */}
          <motion.div
            variants={{
              initial: { opacity: 0, y: 40 },
              hover: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
            className="absolute top-[35%] left-0 w-full pointer-events-none group-hover:pointer-events-auto"
          >
            <div className="flex flex-wrap gap-4 text-xs md:text-sm text-white/90 mb-4 font-semibold">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#f48d60]" />
                {event.date}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#f48d60]" />
                {event.location}
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#f48d60]" />
                {event.attendees}+
              </div>
            </div>

            <p className={`text-white/80 leading-relaxed line-clamp-2 md:line-clamp-3 mb-6 ${isFeatured ? 'text-base' : 'text-sm'}`}>
              {event.description}
            </p>
          </motion.div>

          {/* Button - Static at the bottom */}
          <div className="mt-auto z-20">
            <ShinyButton
              onClick={handleRegister}
              className={`px-8 py-3.5 text-xs md:text-sm font-bold uppercase tracking-widest ${isFeatured ? 'w-auto' : 'w-full'}`}
            >
              Learn More & Register
            </ShinyButton>
          </div>
        </div>
      </div>

      {/* Gradient Glow */}
      <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-[#f48d60]/20 blur-[100px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export default EventCard;
