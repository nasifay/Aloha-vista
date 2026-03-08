'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, MapPin, Users, Clock, Info, ArrowRight } from 'lucide-react';
import GlassPanel from '@/components/ui/GlassPanel';
import Link from 'next/link';

interface EventCalendarProps {
  className?: string;
  events?: any[];
  onRegister?: (event: any) => void;
}

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const EventCalendar: React.FC<EventCalendarProps> = ({ className, events: initialEvents, onRegister }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<number | null>(new Date().getDate());

  const events = initialEvents || [];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    return {
      days: lastDay.getDate(),
      startOffset: firstDay.getDay()
    };
  };

  const { days, startOffset } = getDaysInMonth(currentMonth);
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const day = i - startOffset + 1;
    return day > 0 && day <= days ? day : null;
  });

  const getEventsForDay = (day: number) => {
    const checkDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

    return events.filter(e => {
      const start = new Date(e.startDate || e.date);
      const end = new Date(e.endDate || e.date);

      // Reset times to compare dates only
      const s = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      const e_end = new Date(end.getFullYear(), end.getMonth(), end.getDate());
      const c = new Date(checkDate.getFullYear(), checkDate.getMonth(), checkDate.getDate());

      return c >= s && c <= e_end;
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + (direction === 'prev' ? -1 : 1));
      return next;
    });
    setSelectedDate(null);
  };

  const activeDayEvents = selectedDate ? getEventsForDay(selectedDate) : [];

  return (
    <section className={`py-12 ${className || ''}`}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── CALENDAR GRID ── */}
        <GlassPanel variant="light" accented className="lg:col-span-2 p-8">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#04f3fc]/5 flex items-center justify-center">
                <CalendarIcon className="w-5 h-5 text-[#04f3fc]" />
              </div>
              <h3 className="text-xl font-bold text-[#04f3fc]">Event Calendar</h3>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 p-1.5 rounded-2xl">
              <button onClick={() => navigateMonth('prev')} className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all">
                <ChevronLeft className="w-4 h-4 text-[#04f3fc]" />
              </button>
              <span className="text-sm font-bold text-[#04f3fc] min-w-[140px] text-center">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </span>
              <button onClick={() => navigateMonth('next')} className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all">
                <ChevronRight className="w-4 h-4 text-[#04f3fc]" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDays.map(d => (
              <div key={d} className="text-center py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{d}</div>
            ))}
            {calendarDays.map((day, i) => {
              if (day === null && i >= startOffset + days) return null;
              const dayEvents = day ? getEventsForDay(day) : [];
              const isSelected = selectedDate === day;
              const isToday = day === new Date().getDate() && currentMonth.getMonth() === new Date().getMonth();

              return (
                <button
                  key={i}
                  disabled={!day}
                  onClick={() => day && setSelectedDate(day)}
                  className={`relative aspect-square rounded-2xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${!day ? 'opacity-0 cursor-default' :
                    isSelected ? 'bg-[#04f3fc] text-white shadow-xl scale-110 z-10' :
                      isToday ? 'bg-[#f48d60]/10 text-[#f48d60] border border-[#f48d60]/20' :
                        'hover:bg-slate-50 text-[#04f3fc]'
                    }`}
                >
                  {day}
                  {day && dayEvents.length > 0 && !isSelected && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5">
                      {dayEvents.slice(0, 3).map((_, idx) => (
                        <div key={idx} className={`w-1 h-1 rounded-full ${isToday ? 'bg-[#f48d60]' : 'bg-[#04f3fc]/40'}`} />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </GlassPanel>

        {/* ── SELECTED DAY EVENTS ── */}
        <div className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {selectedDate ? (
              <motion.div
                key={selectedDate}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-full"
              >
                <GlassPanel variant="dark" accented className="p-8 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="flex flex-col items-center justify-center w-12 h-14 bg-white/10 rounded-xl border border-white/10">
                      <span className="text-[10px] font-bold text-white/50 uppercase">{monthNames[currentMonth.getMonth()].substring(0, 3)}</span>
                      <span className="text-xl font-bold text-white leading-none">{selectedDate}</span>
                    </div>
                    <h4 className="text-lg font-bold text-white">Events for this day</h4>
                  </div>

                  {activeDayEvents.length > 0 ? (
                    <div className="space-y-4 flex-1">
                      {activeDayEvents.map(e => (
                        <div key={e.id} className="group p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all">
                          <div className="text-[10px] font-bold text-[#f48d60] uppercase tracking-wider mb-1">{e.type}</div>
                          <h5 className="font-bold text-white text-sm mb-3">{e.title}</h5>
                          <div className="flex items-center gap-3 text-xs text-white/50">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {e.location}</span>
                          </div>
                          {onRegister ? (
                            <button
                              onClick={() => onRegister(e)}
                              className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-[#f48d60] text-white rounded-xl text-xs font-bold hover:bg-[#f48d60]/80 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 cursor-pointer"
                            >
                              Register Now
                            </button>
                          ) : (
                            <Link href={`/events/${e.id}`} className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-[#f48d60] text-white rounded-xl text-xs font-bold hover:bg-[#f48d60]/80 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
                              View Details
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center flex-1 text-center py-10">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <Info className="w-6 h-6 text-white/20" />
                      </div>
                      <p className="text-sm text-white/40 font-medium">No events scheduled for this day.</p>
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-white/10">
                    <Link href="/membership" className="text-xs font-bold text-[#f48d60] hover:text-white transition-colors flex items-center justify-center gap-2">
                      Suggest an Event <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </GlassPanel>
              </motion.div>
            ) : (
              <GlassPanel variant="dark" className="p-8 h-full flex flex-col items-center justify-center text-center">
                <CalendarIcon className="w-12 h-12 text-white/10 mb-6" />
                <h4 className="text-white font-bold mb-2">Select a date</h4>
                <p className="text-white/40 text-sm">Select a date on the calendar to see scheduled networking events.</p>
              </GlassPanel>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default EventCalendar;
