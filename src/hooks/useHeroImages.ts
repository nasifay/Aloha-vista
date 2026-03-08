'use client';

import { useState, useEffect } from 'react';

interface HeroImageData {
  _id?: string;
  page: string;
  imageUrl: string;
  altText: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export function useHeroImage(page: string) {
  const [heroImage, setHeroImage] = useState<HeroImageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHeroImage();
  }, [page]);

  const fetchHeroImage = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/hero-images?page=${page}`);
      const result = await response.json();

      if (result.success && result.data) {
        setHeroImage(result.data);
      } else {
        // No custom hero image found, will use default
        setHeroImage(null);
      }
    } catch (error) {
      console.error('Error fetching hero image:', error);
      setError('Failed to fetch hero image');
    } finally {
      setLoading(false);
    }
  };

  return { heroImage, loading, error };
}

export function useAllHeroImages() {
  const [heroImages, setHeroImages] = useState<Record<string, HeroImageData>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAllHeroImages();
  }, []);

  const fetchAllHeroImages = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/hero-images');
      const result = await response.json();

      if (result.success && result.data) {
        const imagesMap: Record<string, HeroImageData> = {};
        result.data.forEach((image: HeroImageData) => {
          imagesMap[image.page] = image;
        });
        setHeroImages(imagesMap);
      }
    } catch (error) {
      console.error('Error fetching hero images:', error);
      setError('Failed to fetch hero images');
    } finally {
      setLoading(false);
    }
  };

  return { heroImages, loading, error, refetch: fetchAllHeroImages };
}
