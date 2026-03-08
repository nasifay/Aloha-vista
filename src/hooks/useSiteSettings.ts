'use client';

import { useState, useEffect } from 'react';

interface SiteSettings {
  logoUrl?: string;
  logoAlt?: string;
  faviconUrl?: string;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>({
    logoUrl: '/logo.png',
    logoAlt: 'Aloha Vista Logo',
    faviconUrl: '/favicon.ico'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSiteSettings();
  }, []);

  const fetchSiteSettings = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/site-settings');
      const result = await response.json();

      if (result.success && result.data) {
        setSettings(result.data);
      }
    } catch (error) {
      console.error('Error fetching site settings:', error);
      setError('Failed to fetch site settings');
    } finally {
      setLoading(false);
    }
  };

  return { settings, loading, error };
}
