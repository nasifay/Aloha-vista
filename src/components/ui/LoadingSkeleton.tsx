'use client';

import { motion } from 'framer-motion';

interface LoadingSkeletonProps {
  variant?: 'page' | 'header' | 'card' | 'text';
  className?: string;
}

export default function LoadingSkeleton({ variant = 'page', className = '' }: LoadingSkeletonProps) {
  const baseClasses = 'bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%] animate-pulse';
  
  const variants = {
    page: 'min-h-screen w-full',
    header: 'h-16 w-full',
    card: 'rounded-lg p-6',
    text: 'h-4 w-3/4 rounded'
  };

  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      style={{
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s ease-in-out infinite'
      }}
    />
  );
}

export function PageLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col space-y-4 p-6"
      >
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-10 h-10 bg-gray-200 rounded-lg animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-8 bg-gray-200 rounded w-1/4 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-1/6 animate-pulse" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-xl p-6 space-y-4"
            >
              <div className="h-32 bg-gray-100 rounded-lg animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 bg-gray-200 rounded animate-pulse" 
                   style={{ width: `${Math.random() * 40 + 60}%` }} />
            ))}
          </div>
        </div>
      </motion.div>
      
      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}

export function MinimalLoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 backdrop-blur-sm z-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="relative"
      >
        <div className="w-12 h-12 border-2 border-gray-200 border-t-gray-800 rounded-full animate-spin" />
        <div className="absolute inset-0 w-12 h-12 border-2 border-transparent border-b-gray-400 rounded-full animate-spin animation-delay-150" />
      </motion.div>
    </div>
  );
}
