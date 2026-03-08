'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Upload, Edit, Trash2, Image as ImageIcon, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import HeroImageManager from '@/components/admin/HeroImageManager'

interface CMSImage {
    id: string
    name: string
    url: string
    section: string
    size: number
    createdAt: string
    updatedAt: string
    altText?: string
}

const SECTIONS = [
    { id: 'hero', name: 'Hero Section' },
    { id: 'about', name: 'About Section' },
    { id: 'services', name: 'Services Section' },
    { id: 'testimonials', name: 'Testimonials Section' },
    { id: 'partners', name: 'Partners Section' },
    { id: 'gallery', name: 'Gallery Section' },
    { id: 'blog', name: 'Blog Section' },
]

function ImageUploadDialog({ 
    isOpen, 
    onClose, 
    onUpload, 
    section 
}: {
    isOpen: boolean
    onClose: () => void
    onUpload: (section: string, file: File) => void
    section: string
}) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [isUploading, setIsUploading] = useState(false)

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            // Check file size (20MB limit)
            if (file.size > 20 * 1024 * 1024) {
                alert('File size must be less than 20MB')
                return
            }
            setSelectedFile(file)
        }
    }

    const handleUpload = async () => {
        if (!selectedFile) return

        setIsUploading(true)
        try {
            const formData = new FormData()
            formData.append('file', selectedFile)
            formData.append('section', section)

            const response = await fetch('/api/cms/upload-image', {
                method: 'POST',
                body: formData,
            })

            if (response.ok) {
                const result = await response.json()
                onUpload(section, selectedFile)
                onClose()
                setSelectedFile(null)
            } else {
                throw new Error('Upload failed')
            }
        } catch (error) {
            console.error('Upload error:', error)
            alert('Failed to upload image')
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-white border border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-brand-primary-900 flex items-center gap-2">
                        <Upload className="w-5 h-5 text-brand-primary-500" />
                        Upload Image for {section}
                    </DialogTitle>
                    <DialogDescription className="text-brand-primary-900/60 pt-2">
                        Select an image file (Max size: 20MB)
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileSelect}
                            className="hidden"
                            id="file-upload"
                        />
                        <label
                            htmlFor="file-upload"
                            className="cursor-pointer flex flex-col items-center gap-2"
                        >
                            <ImageIcon className="w-8 h-8 text-gray-400" />
                            <span className="text-sm text-gray-600">
                                {selectedFile ? selectedFile.name : 'Choose an image file'}
                            </span>
                            {selectedFile && (
                                <span className="text-xs text-gray-500">
                                    ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                                </span>
                            )}
                        </label>
                    </div>
                </div>
                <DialogFooter className="flex gap-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={isUploading}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleUpload}
                        disabled={!selectedFile || isUploading}
                        className="bg-brand-primary-500 hover:bg-brand-primary-600"
                    >
                        {isUploading ? 'Uploading...' : 'Upload Image'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function ImageEditDialog({ 
    isOpen, 
    onClose, 
    image, 
    onUpdate 
}: {
    isOpen: boolean
    onClose: () => void
    image: CMSImage | null
    onUpdate: (image: CMSImage) => void
}) {
    const [altText, setAltText] = useState(image?.altText || '')

    const handleUpdate = async () => {
        if (!image) return

        try {
            const response = await fetch('/api/cms/update-image', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: image.id,
                    altText,
                }),
            })

            if (response.ok) {
                const result = await response.json()
                onUpdate({ ...image, altText })
                onClose()
            } else {
                throw new Error('Update failed')
            }
        } catch (error) {
            console.error('Update error:', error)
            alert('Failed to update image')
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-white border border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="text-brand-primary-900 flex items-center gap-2">
                        <Edit className="w-5 h-5 text-brand-primary-500" />
                        Edit Image Details
                    </DialogTitle>
                    <DialogDescription className="text-brand-primary-900/60 pt-2">
                        Update image information for {image?.section}
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div>
                        <label className="text-sm font-medium text-brand-primary-700 mb-2">
                            Image URL
                        </label>
                        <Input
                            value={image?.url || ''}
                            readOnly
                            className="bg-gray-50"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-brand-primary-700 mb-2">
                            Alt Text (for accessibility)
                        </label>
                        <textarea
                            value={altText}
                            onChange={(e) => setAltText(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-brand-primary-900 placeholder:text-gray-400 focus:border-brand-primary-500 focus:outline-none focus:ring-1 focus:ring-brand-primary-500 transition-all outline-none"
                            rows={3}
                            placeholder="Describe this image for screen readers..."
                        />
                    </div>
                    {image && (
                        <div className="mt-4">
                            <img 
                                src={image.url} 
                                alt={image.altText || image.name}
                                className="w-full h-48 object-cover rounded-lg border border-gray-200"
                            />
                        </div>
                    )}
                </div>
                <DialogFooter className="flex gap-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleUpdate}
                        className="bg-brand-primary-500 hover:bg-brand-primary-600"
                    >
                        Update Image
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function CMSPage() {
    const [activeTab, setActiveTab] = useState('hero-images')
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedSection, setSelectedSection] = useState('all')
    const [images, setImages] = useState<CMSImage[]>([])
    const [loading, setLoading] = useState(true)
    const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [selectedImage, setSelectedImage] = useState<CMSImage | null>(null)

    useEffect(() => {
        fetchImages()
    }, [])

    const fetchImages = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/cms/images')
            if (response.ok) {
                const result = await response.json()
                setImages(result.images)
            }
        } catch (error) {
            console.error('Failed to fetch images:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleUpload = async (section: string, file: File) => {
        try {
            const formData = new FormData()
            formData.append('file', file)
            formData.append('section', section)

            const response = await fetch('/api/cms/upload-image', {
                method: 'POST',
                body: formData,
            })

            if (response.ok) {
                await fetchImages()
            }
        } catch (error) {
            console.error('Upload error:', error)
        }
    }

    const handleUpdate = async (updatedImage: CMSImage) => {
        try {
            const response = await fetch('/api/cms/update-image', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedImage),
            })

            if (response.ok) {
                await fetchImages()
            }
        } catch (error) {
            console.error('Update error:', error)
        }
    }

    const handleDelete = async (imageId: string) => {
        if (!confirm('Are you sure you want to delete this image? This action cannot be undone.')) {
            return
        }

        try {
            const response = await fetch(`/api/cms/delete-image?id=${imageId}`, {
                method: 'DELETE',
            })

            if (response.ok) {
                await fetchImages()
            }
        } catch (error) {
            console.error('Delete error:', error)
        }
    }

    const filteredImages = images.filter(image => {
        const matchesSearch = image.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           image.section.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesSection = selectedSection === 'all' || image.section === selectedSection
        return matchesSearch && matchesSection
    })

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-bold text-brand-primary-900 mb-2">
                        Content Management System
                    </h1>
                    <p className="text-brand-primary-600 mb-6">
                        Manage images and content across all sections of your website
                    </p>
                </motion.div>

                <Tabs value={activeTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                        <TabsTrigger value="hero-images">Hero Images</TabsTrigger>
                        <TabsTrigger value="images">General Images</TabsTrigger>
                    </TabsList>
                    <TabsContent value="hero-images" className="space-y-6">
                        <HeroImageManager />
                    </TabsContent>
                    <TabsContent value="images" className="space-y-6">
                        {/* Controls */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <div className="flex flex-col lg:flex-row gap-4 items-start">
                                {/* Search */}
                                <div className="relative flex-1 max-w-md">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <Input
                                        placeholder="Search images by name or section..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-10 w-full"
                                    />
                                </div>

                                {/* Section Filter */}
                                <div className="flex gap-2">
                                    <select
                                        value={selectedSection}
                                        onChange={(e) => setSelectedSection(e.target.value)}
                                        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-brand-primary-900 focus:border-brand-primary-500 focus:outline-none focus:ring-1 focus:ring-brand-primary-500"
                                    >
                                        <option value="all">All Sections</option>
                                        {SECTIONS.map(section => (
                                            <option key={section.id} value={section.id}>
                                                {section.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Upload Button */}
                                <Button
                                    onClick={() => setUploadDialogOpen(true)}
                                    className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Upload Image
                                </Button>
                            </div>
                        </div>

                        {/* Images Grid */}
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500"></div>
                            </div>
                        ) : filteredImages.length === 0 ? (
                            <div className="text-center py-12">
                                <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
                                <p className="text-gray-600">
                                    {searchQuery || selectedSection !== 'all' 
                                        ? "Try adjusting your search or filter criteria."
                                        : "Upload your first image to get started."}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredImages.map((image) => (
                                    <motion.div
                                        key={image.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group hover:shadow-md transition-all duration-200"
                                    >
                                        {/* Image */}
                                        <div className="aspect-video bg-gray-100 relative">
                                            <img
                                                src={image.url}
                                                alt={image.altText || image.name}
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Section Badge */}
                                            <div className="absolute top-2 left-2">
                                                <span className="bg-brand-primary-500 text-white text-xs px-2 py-1 rounded-full">
                                                    {image.section}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="p-4 space-y-2">
                                            <h3 className="font-semibold text-brand-primary-900 text-sm truncate">
                                                {image.name}
                                            </h3>
                                            <p className="text-xs text-gray-500">
                                                {(image.size / 1024 / 1024).toFixed(2)} MB • {image.createdAt}
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className="p-4 pt-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => {
                                                    setSelectedImage(image)
                                                    setEditDialogOpen(true)
                                                }}
                                                className="p-2 rounded-lg text-brand-primary-600 hover:bg-brand-primary-50 transition-colors"
                                                title="Edit image"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(image.id)}
                                                className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                                                title="Delete image"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>

            {/* Dialogs */}
            <ImageUploadDialog
                isOpen={uploadDialogOpen}
                onClose={() => setUploadDialogOpen(false)}
                onUpload={handleUpload}
                section={selectedSection === 'all' ? 'hero' : selectedSection}
            />

            <ImageEditDialog
                isOpen={editDialogOpen}
                onClose={() => setEditDialogOpen(false)}
                image={selectedImage}
                onUpdate={handleUpdate}
            />
        </main>
    )
}
