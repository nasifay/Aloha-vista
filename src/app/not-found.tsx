'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Search, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 pt-32 pb-10 relative z-10 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary-500/10 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-guide/10 rounded-full blur-[128px] animate-pulse delay-700" />
      </div>

      <div className="max-w-2xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* 404 Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-primary-500/20 bg-brand-primary-500/5 text-brand-primary-400 text-sm font-medium tracking-widest uppercase">
              <AlertCircle className="w-4 h-4" />
              Error 404
            </div>
          </div>

          {/* Large Title */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
              Lost in <span className="text-gradient">Space</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-gray-60 max-w-lg mx-auto leading-relaxed">
              The page you are looking for seems to have vanished into the
              digital void. Let's get you back on track.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              asChild
              className="w-full sm:w-auto bg-brand-primary-500 hover:bg-brand-primary-600 text-white h-12 px-8 rounded-xl font-semibold shadow-lg shadow-brand-primary-500/20 transition-all cursor-pointer"
            >
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="w-full sm:w-auto border-white/10 bg-white/5 hover:bg-white/10 text-white h-12 px-8 rounded-xl font-semibold transition-all cursor-pointer"
            >
              <Link href="/events">
                <Search className="w-4 h-4 mr-2" />
                Browse Events
              </Link>
            </Button>
          </div>

          {/* Quick Links */}
          <div className="pt-12 border-t border-white/5">
            <p className="text-xs font-medium text-brand-gray-70 uppercase tracking-[0.2em] mb-6">
              Or visit our core sections
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Who We Are', href: '/who-we-are' },
                { name: 'What We Offer', href: '/what-we-offer' },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-brand-gray-60 hover:text-brand-primary-400 transition-colors py-2 px-4 rounded-lg bg-white/[0.02] border border-transparent hover:border-brand-primary-500/20"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Futuristic Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
}
