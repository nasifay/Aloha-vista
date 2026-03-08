'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Github, Globe, Shield, Scale, FileText, ArrowUpRight } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { STATIC_LEGAL_LINKS, type LegalLink } from '@/lib/legal-links'
import type { SocialMediaLink } from '@/lib/social-media';

const Footer = () => {
  const { settings } = useSiteSettings();
  const currentYear = new Date().getFullYear();
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [socialMediaLinks, setSocialMediaLinks] = useState<SocialMediaLink[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setHeight(entry.contentRect.height);
      }
    });

    resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const fetchSocialMediaLinks = async () => {
      try {
        const response = await fetch('/api/social-media/public');
        const links = await response.json();
        setSocialMediaLinks(links);
      } catch (error) {
        console.error('Failed to fetch social media links:', error);
      }
    };

    fetchSocialMediaLinks();
  }, []);

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'linkedin':
        return Linkedin;
      case 'twitter':
        return Twitter;
      case 'facebook':
        return Facebook;
      case 'instagram':
        return Instagram;
      case 'youtube':
        return Youtube;
      case 'github':
        return Github;
      default:
        return Globe;
    }
  };

  const footerLinks = {
    company: [
      { name: 'About Aloha Vista', href: '/about-us' },
      { name: 'Contact Us', href: '/contact' },
    ],
    legal: STATIC_LEGAL_LINKS.map((link, index) => ({
      ...link,
      icon: index === 0 ? Shield : index === 1 ? Scale : index === 2 ? FileText : Globe,
    })),
  };

  return (
    <div
      className="relative w-full"
      style={{ height: height > 0 ? height : 'auto' }}
    >
      <div className="fixed bottom-0 w-full z-0" ref={containerRef}>
        <footer className="bg-white border-t border-slate-100 pt-20 pb-10 relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none [background-image:radial-gradient(circle,#0F6F73_1px,transparent_1px)] [background-size:32px_32px]" />

          <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">

              {/* Brand Column */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <Link href="/" className="inline-block">
                    <Image
                      src={settings.logoUrl || '/logo.png'}
                      alt={settings.logoAlt || 'Aloha Vista Logo'}
                      width={120}
                      height={30}
                      className="h-8 md:h-10 w-auto"
                    />
                  </Link>
                  <p className="text-[#0F6F73] text-lg font-bold tracking-tight">
                    ALOHA VISTA
                  </p>
                  <p className="text-slate-600 text-sm font-medium italic">
                    "Experience the Warmth. See the Vista"
                  </p>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed max-w-sm font-medium">
                  Ethiopia's premier B2B networking and event management platform.
                  We foster meaningful connections and strategic partnerships
                  that drive sustainable business growth worldwide.
                </p>

                <div className="flex items-center gap-4">
                  {socialMediaLinks.map((link) => {
                    const Icon = getSocialIcon(link.platform);
                    return (
                      <Link
                        key={link._id.toString()}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#0F6F73]/40 hover:text-[#0F6F73] hover:bg-[#0F6F73]/5 transition-all duration-300"
                      >
                        <Icon className="w-5 h-5" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Links Columns */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-8">

                {/* Company Links */}
                <div>
                  <h4 className="text-[#0F6F73] text-xs font-black uppercase tracking-[0.3em] mb-8">Company</h4>
                  <ul className="space-y-4">
                    {footerLinks.company.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="group flex items-center gap-2 text-slate-500 hover:text-[#0F6F73] text-sm font-semibold transition-colors w-fit"
                        >
                          {link.name}
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal Links */}
                <div>
                  <h4 className="text-[#0F6F73] text-xs font-black uppercase tracking-[0.3em] mb-8">Legal & Trust</h4>
                  <ul className="grid grid-cols-1 gap-4">
                    {footerLinks.legal.map((link) => {
                      const Icon = link.icon;
                      return (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className="flex items-center gap-3 text-slate-500 hover:text-[#0F6F73] text-sm font-semibold transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#0F6F73]/5 group-hover:text-[#0F6F73] transition-all">
                              <Icon className="w-4 h-4" />
                            </div>
                            {link.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col items-center md:items-start gap-1">
                <p className="text-[11px] font-bold text-[#0F6F73]/40 uppercase tracking-widest">
                  © {currentYear} Aloha Vista Events & Networking PLC
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  All rights reserved. Designed for professional excellence.
                </p>
              </div>

              <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-slate-50 border border-slate-100">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f48d60] animate-pulse" />
                <span className="text-[10px] font-black text-[#0F6F73] uppercase tracking-[0.2em]">
                  Global Events • Strategic Partnerships
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Footer;
