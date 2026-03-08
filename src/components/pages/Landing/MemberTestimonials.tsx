"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";
import { getSocialProofAction } from "@/app/actions/member-stories";

interface MemberTestimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  initials: string;
  avatarUrl?: string;
}

const MemberTestimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<MemberTestimonial[]>([]);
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
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) {
    return (
      <section className="relative py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return null; // Don't show section if no testimonials
  }

  return (
    <section className="relative py-24 bg-white overflow-hidden">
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
              Member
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
            What Our Members Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#0F6F73]/60 max-w-xl mx-auto"
          >
            Real experiences from our valued members
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
              className="relative flex flex-col bg-[#f8fafc] rounded-2xl p-8 shadow-sm border border-[#0F6F73]/5 hover:shadow-md hover:border-[#0F6F73]/15 transition-all duration-500 group"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-[#f48d60]/20">
                <Quote className="w-8 h-8" />
              </div>

              {/* Avatar */}
              <div className="flex items-center mb-6">
                {testimonial.avatarUrl ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <Image
                      src={testimonial.avatarUrl}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#0F6F73]/10 flex items-center justify-center mr-4">
                    <span className="text-[#0F6F73] font-semibold">
                      {testimonial.initials}
                    </span>
                  </div>
                )}
                <div>
                  <div className="font-semibold text-[#0F6F73]">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-[#0F6F73]/60">
                    {testimonial.title}
                    {testimonial.company && `, ${testimonial.company}`}
                  </div>
                </div>
              </div>

              {/* Quote */}
              <p className="text-[#0F6F73]/80 text-sm leading-relaxed flex-grow">
                "{testimonial.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemberTestimonials;
