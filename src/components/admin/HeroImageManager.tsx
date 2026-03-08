'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Upload, Edit2, Trash2, Save, X, Eye } from 'lucide-react';
import { useUploadThing } from '@/utils/uploadthing';

interface HeroImageData {
  _id?: string;
  page: string;
  imageUrl: string;
  altText: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const PAGES = [
  { value: 'events', label: 'Events', defaultImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1920&q=80' },
  { value: 'membership', label: 'Investors', defaultImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80' },
  { value: 'about-us', label: 'About', defaultImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80' },
  { value: 'partners', label: 'Partners', defaultImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80' },
  { value: 'contact', label: 'Contact', defaultImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=80' },
];

export default function HeroImageManager() {
  const [heroImages, setHeroImages] = useState<Record<string, HeroImageData>>({});
  const [loading, setLoading] = useState(true);
  const [editingPage, setEditingPage] = useState<string | null>(null);
  const [previewPage, setPreviewPage] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<HeroImageData>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const { startUpload } = useUploadThing('heroImage');

  useEffect(() => {
    fetchHeroImages();
  }, []);

  const fetchHeroImages = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/hero-images');
      const result = await response.json();
      
      if (result.success) {
        const imagesMap: Record<string, HeroImageData> = {};
        result.data.forEach((image: HeroImageData) => {
          imagesMap[image.page] = image;
        });
        setHeroImages(imagesMap);
      } else {
        setError('Failed to load hero images');
      }
    } catch (error) {
      console.error('Error fetching hero images:', error);
      setError('Failed to load hero images');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (page: string) => {
    const currentImage = heroImages[page];
    setFormData({
      page,
      imageUrl: currentImage?.imageUrl || PAGES.find(p => p.value === page)?.defaultImage || '',
      altText: currentImage?.altText || `Hero image for ${PAGES.find(p => p.value === page)?.label} page`,
      isActive: currentImage?.isActive ?? true,
    });
    setEditingPage(page);
    setError(null);
    setSuccess(null);
  };

  const handleSave = async () => {
    if (!editingPage) return;

    try {
      setSaving(true);
      setError(null);

      const response = await fetch('/api/hero-images', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setHeroImages(prev => ({
          ...prev,
          [editingPage]: result.data
        }));
        setSuccess('Hero image updated successfully');
        setEditingPage(null);
        setFormData({});
      } else {
        setError(result.message || 'Failed to update hero image');
      }
    } catch (error) {
      console.error('Error saving hero image:', error);
      setError('Failed to update hero image');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    try {
      const uploadResult = await startUpload([file]);
      if (uploadResult && uploadResult[0]) {
        const url = uploadResult[0].ufsUrl || uploadResult[0].url;
        setFormData(prev => ({ ...prev, imageUrl: url }));
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      setError('Failed to upload image');
    }
  };

  const handleDelete = async (page: string) => {
    if (!confirm(`Are you sure you want to delete the hero image for ${PAGES.find(p => p.value === page)?.label}?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/hero-images?page=${page}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setHeroImages(prev => {
          const newImages = { ...prev };
          delete newImages[page];
          return newImages;
        });
        setSuccess('Hero image deleted successfully');
      } else {
        setError(result.message || 'Failed to delete hero image');
      }
    } catch (error) {
      console.error('Error deleting hero image:', error);
      setError('Failed to delete hero image');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F6F73]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#0F6F73]">Hero Images Management</h2>
          <p className="text-gray-600 mt-1">Manage background images for all page hero sections</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PAGES.map((pageConfig) => {
          const heroImage = heroImages[pageConfig.value];
          const isEditing = editingPage === pageConfig.value;
          const isPreviewing = previewPage === pageConfig.value;

          return (
            <motion.div
              key={pageConfig.value}
              layout
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
            >
              {/* Image Preview */}
              <div className="relative h-48 bg-gray-100">
                <img
                  src={heroImage?.imageUrl || pageConfig.defaultImage}
                  alt={heroImage?.altText || `${pageConfig.label} hero`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                  {pageConfig.label}
                </div>
                <div className="absolute bottom-2 left-2 flex gap-2">
                  <button
                    onClick={() => setPreviewPage(isPreviewing ? null : pageConfig.value)}
                    className="bg-white/90 hover:bg-white p-2 rounded-lg shadow-sm transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{pageConfig.label}</h3>
                  <div className="flex items-center gap-2">
                    {heroImage?.isActive && (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                        Active
                      </span>
                    )}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {!isEditing ? (
                    <motion.div
                      key="view"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div className="text-sm text-gray-600">
                        <p className="truncate">{heroImage?.imageUrl || 'Default image'}</p>
                        <p className="mt-1">Alt: {heroImage?.altText || 'Default alt text'}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(pageConfig.value)}
                          className="flex-1 bg-[#0F6F73] hover:bg-[#0d5a5d] text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </button>
                        {heroImage && (
                          <button
                            onClick={() => handleDelete(pageConfig.value)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="edit"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Image URL
                        </label>
                        <input
                          type="url"
                          value={formData.imageUrl || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0F6F73] focus:border-transparent"
                          placeholder="Enter image URL"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Or Upload Image
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleImageUpload(file);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-[#0F6F73] file:text-white hover:file:bg-[#0d5a5d]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Alt Text
                        </label>
                        <input
                          type="text"
                          value={formData.altText || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, altText: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#0F6F73] focus:border-transparent"
                          placeholder="Enter alt text"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`active-${pageConfig.value}`}
                          checked={formData.isActive ?? true}
                          onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                          className="rounded border-gray-300 text-[#0F6F73] focus:ring-[#0F6F73]"
                        />
                        <label htmlFor={`active-${pageConfig.value}`} className="text-sm text-gray-700">
                          Active
                        </label>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={handleSave}
                          disabled={saving}
                          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                        >
                          <Save className="w-4 h-4" />
                          {saving ? 'Saving...' : 'Save'}
                        </button>
                        <button
                          onClick={() => {
                            setEditingPage(null);
                            setFormData({});
                          }}
                          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewPage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setPreviewPage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={heroImages[previewPage]?.imageUrl || PAGES.find(p => p.value === previewPage)?.defaultImage}
                alt={heroImages[previewPage]?.altText || `${previewPage} hero`}
                className="w-full h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setPreviewPage(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
