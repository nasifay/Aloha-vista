'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import ShinyButton from '@/components/ui/ShinyButton';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Events', href: '/events' },
  { name: 'Investors', href: '/membership' },
  { name: 'About', href: '/about-us' },
  { name: 'Partners', href: '/partners' },
  { name: 'Contact', href: '/contact' },
];

const Header = () => {
  const { settings } = useSiteSettings();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);

  // White text on dark hero sections (before scrolling)
  const darkHeroPages = ['/', '/about-us', '/membership', '/partners', '/events', '/contact'];
  const isHeroLight = darkHeroPages.includes(pathname) && !isScrolled;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Fetch upcoming events
    const fetchUpcomingEvents = async () => {
      try {
        const response = await fetch('/api/upcoming-events');
        const data = await response.json();
        if (data.success) {
          setUpcomingEvents(data.events);
        } else {
          console.error('API returned success=false');
        }
      } catch (error) {
        console.error('Failed to fetch upcoming events:', error);
      }
    };

    fetchUpcomingEvents();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const headerVariants = {
    initial: {
      width: '100%',
      maxWidth: '100%',
      top: 0,
      borderRadius: 0,
      backgroundColor: 'rgba(0, 0, 0, 0)',
      borderColor: 'rgba(255, 255, 255, 0)',
      backdropFilter: 'blur(0px)',
      boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
      paddingTop: 24,
      paddingBottom: 24,
      paddingLeft: 32,
      paddingRight: 32,
    },
    scrolled: {
      width: isMobile ? '100%' : '90%',
      maxWidth: isMobile ? '100%' : '64rem', // max-w-5xl
      top: isMobile ? 0 : 24, // top-6
      borderRadius: isMobile ? 0 : 999,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderColor: 'rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(12px)',
      boxShadow:
        '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 24,
      paddingRight: 24,
    },
  };

  return (
    <>
      <motion.header
        initial="initial"
        animate={isScrolled ? 'scrolled' : 'initial'}
        variants={headerVariants}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }} // Custom spring-like bezier for smoothness
        className="fixed z-[200] flex flex-col font-secondary left-1/2 -translate-x-1/2 border overflow-hidden"
      >
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={settings.logoUrl || '/logo.png'}
                alt={settings.logoAlt || 'Aloha Vista Logo'}
                width={240}
                height={56}
                priority
                className="h-14 w-auto"
              />
              <span className={`text-2xl font-bold ${isHeroLight ? 'text-white' : 'text-[#052525]'}`}>
                ALOHA VISTA
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-10 shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`paragraph-sm font-medium hover:text-#0F6F73 transition-colors ${isHeroLight ? 'text-white/90' : 'text-[#052525]'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:block">
              <Link href="/membership">
                <ShinyButton>Join Network</ShinyButton>
              </Link>
            </div>

            <button
              className={`md:hidden p-2 ${isHeroLight ? 'text-white' : 'text-[#052525]'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[190] bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 md:hidden"
          >
            <nav className="flex flex-col items-center space-y-6 mb-12 w-full">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="h4 text-[#052525] hover:text-#0F6F73 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <Link href="/membership" className="w-full max-w-xs" onClick={() => setIsMobileMenuOpen(false)}>
              <ShinyButton className="w-full py-4 text-lg">
                Join Network
              </ShinyButton>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
