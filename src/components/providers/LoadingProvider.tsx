'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MinimalLoadingSpinner } from '@/components/ui/LoadingSkeleton';
import { useRouter } from 'next/navigation';

interface LoadingContextType {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider');
  }
  return context;
}

interface LoadingProviderProps {
  children: ReactNode;
}

export default function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleRouteChangeStart = () => {
      timeoutId = setTimeout(() => {
        setIsLoading(true);
      }, 100);
    };

    const handleRouteChangeComplete = () => {
      clearTimeout(timeoutId);
      setIsLoading(false);
    };

    const originalPush = router.push;
    const originalReplace = router.replace;
    const originalBack = router.back;

    router.push = async (...args) => {
      handleRouteChangeStart();
      try {
        await originalPush(...args);
      } finally {
        setTimeout(handleRouteChangeComplete, 50);
      }
    };

    router.replace = async (...args) => {
      handleRouteChangeStart();
      try {
        await originalReplace(...args);
      } finally {
        setTimeout(handleRouteChangeComplete, 50);
      }
    };

    router.back = () => {
      handleRouteChangeStart();
      originalBack();
      setTimeout(handleRouteChangeComplete, 50);
    };

    return () => {
      clearTimeout(timeoutId);
      router.push = originalPush;
      router.replace = originalReplace;
      router.back = originalBack;
    };
  }, [router]);

  const setLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  return (
    <LoadingContext.Provider value={{ isLoading, setLoading }}>
      {isLoading && <MinimalLoadingSpinner />}
      {children}
    </LoadingContext.Provider>
  );
}
