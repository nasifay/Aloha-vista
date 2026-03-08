'use client'

import { useState, useCallback, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DialogClose } from '@radix-ui/react-dialog'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { GripVertical, Upload, Eye, Plus, Trash2, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Edit2, Save, X, FileText } from 'lucide-react'
import { generateReactHelpers } from '@uploadthing/react'

import type { SectionContent } from '@/lib/page-content-schema'
import { getPageSectionsAction, updateSectionAction, listPagesAction } from '@/app/(admin)/admin/pages/actions'
import { uploadRouter } from '@/lib/uploadthing'
import type { UploadRouter } from '@/lib/uploadthing'
import { PAGE_SLUGS, PAGE_LABELS, PAGE_SECTIONS, SECTION_LABELS, type PageSlug } from '@/lib/page-content-constants'

const { useUploadThing } = generateReactHelpers<UploadRouter>()

// ────────────────────────────────────────────
// UploadThing Components
// ────────────────────────────────────────────

function UploadThingField({
    value,
    onChange,
    label,
    endpoint,
    accept,
    maxSize,
}: {
    value: string
    onChange: (url: string) => void
    label: string
    endpoint: 'pageImage' | 'pageVideo'
    accept: string
    maxSize: string
}) {
    const [previewDialogOpen, setPreviewDialogOpen] = useState(false)
    
    const { startUpload, isUploading } = useUploadThing(
        endpoint as keyof UploadRouter,
        {
            onClientUploadComplete: (res: any) => {
                if (res && res[0]) {
                    onChange(res[0].url)
                    alert(`${label} uploaded successfully!`)
                }
            },
            onUploadError: (error: any) => {
                alert(`Upload failed: ${error.message}`)
            },
        }
    )

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (file) {
            startUpload([file])
        }
    }

    return (
        <div className="space-y-1.5">
            <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                {label}
            </label>
            <div className="flex gap-2">
                <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={`${label} URL or upload new ${label.toLowerCase()}`}
                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-10"
                />
                <div className="flex gap-1">
                    <div className="relative">
                        <input
                            type="file"
                            accept={accept}
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            disabled={isUploading}
                        />
                        <button
                            type="button"
                            disabled={isUploading}
                            className="p-2 rounded-lg text-brand-primary-600 hover:bg-brand-primary-50 transition-colors disabled:opacity-50"
                            title={`Upload ${label.toLowerCase()}`}
                        >
                            <Upload className="w-4 h-4" />
                        </button>
                    </div>
                    {value && (
                        <button
                            type="button"
                            onClick={() => setPreviewDialogOpen(true)}
                            className="p-2 rounded-lg text-brand-primary-600 hover:bg-brand-primary-50 transition-colors"
                            title={`Preview ${label.toLowerCase()}`}
                        >
                            <Eye className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
            {isUploading && (
                <p className="text-xs text-brand-primary-900/60">Uploading...</p>
            )}

            {/* Preview Dialog */}
            {value && (
                <Dialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen}>
                    <DialogContent className="max-w-2xl bg-white border border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                        <DialogHeader>
                            <DialogTitle className="text-brand-primary-900">{label} Preview</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            {endpoint === 'pageVideo' ? (
                                <video
                                    src={value}
                                    controls
                                    className="w-full h-96 rounded-lg border border-gray-200"
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <img
                                    src={value}
                                    alt={label}
                                    className="w-full h-96 object-contain rounded-lg border border-gray-200"
                                />
                            )}
                            <div className="mt-4">
                                <p className="text-sm text-gray-600 break-all">{value}</p>
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button className="bg-brand-primary-500 hover:bg-brand-primary-600">
                                    Close Preview
                                </Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    )
}

// ────────────────────────────────────────────
// Image Upload Component
// ────────────────────────────────────────────

function ImageUploadField({
    value,
    onChange,
    label,
    sectionId,
    pageSlug,
}: {
    value: string
    onChange: (url: string) => void
    label: string
    sectionId: string
    pageSlug: string
}) {
    const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
    const [previewDialogOpen, setPreviewDialogOpen] = useState(false)
    const [isUploading, setIsUploading] = useState(false)

    const handleFileUpload = async (file: File) => {
        if (file.size > 20 * 1024 * 1024) {
            alert('File size must be less than 20MB')
            return
        }

        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
        if (!allowedTypes.includes(file.type)) {
            alert('Only image files are allowed')
            return
        }

        setIsUploading(true)
        try {
            const formData = new FormData()
            formData.append('file', file)
            formData.append('sectionId', sectionId)
            formData.append('pageSlug', pageSlug)

            const response = await fetch('/api/pages/upload-image', {
                method: 'POST',
                body: formData,
            })

            if (response.ok) {
                const result = await response.json()
                onChange(result.url)
                setUploadDialogOpen(false)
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
        <div className="space-y-1.5">
            <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                {label}
            </label>
            <div className="flex gap-2">
                <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Image URL or upload new image"
                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-10"
                />
                <div className="flex gap-1">
                    <button
                        type="button"
                        onClick={() => setUploadDialogOpen(true)}
                        className="p-2 rounded-lg text-brand-primary-600 hover:bg-brand-primary-50 transition-colors"
                        title="Upload image"
                    >
                        <Upload className="w-4 h-4" />
                    </button>
                    {value && (
                        <button
                            type="button"
                            onClick={() => setPreviewDialogOpen(true)}
                            className="p-2 rounded-lg text-brand-primary-600 hover:bg-brand-primary-50 transition-colors"
                            title="Preview image"
                        >
                            <Eye className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Upload Dialog */}
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                <DialogContent className="max-w-md bg-white border border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-brand-primary-900 flex items-center gap-2">
                            <Upload className="w-5 h-5 text-brand-primary-500" />
                            Upload Image for {label}
                        </DialogTitle>
                        <DialogDescription className="text-brand-primary-900/60 pt-2">
                            JPEG, PNG, GIF, WebP • Max size: 20MB
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0]
                                    if (file) handleFileUpload(file)
                                }}
                                className="hidden"
                                id="file-upload"
                            />
                            <label
                                htmlFor="file-upload"
                                className="cursor-pointer flex flex-col items-center gap-2"
                            >
                                <Upload className="w-8 h-8 text-gray-400" />
                                <span className="text-sm text-gray-600">
                                    Click to upload or drag and drop
                                </span>
                            </label>
                        </div>
                        {value && (
                            <div className="mt-4">
                                <p className="text-xs text-gray-500 mb-2">Current image:</p>
                                <img
                                    src={value}
                                    alt={label}
                                    className="w-full h-32 object-cover rounded-lg border border-gray-200"
                                />
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" className="border-brand-primary-500/20 text-brand-primary-900 hover:bg-brand-primary-50">
                                Cancel
                            </Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Preview Dialog */}
            <Dialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen}>
                <DialogContent className="max-w-2xl bg-white border border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-brand-primary-900">Image Preview</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <img
                            src={value}
                            alt={label}
                            className="w-full h-96 object-contain rounded-lg border border-gray-200"
                        />
                        <div className="mt-4">
                            <p className="text-sm text-gray-600 break-all">{value}</p>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button className="bg-brand-primary-500 hover:bg-brand-primary-600">
                                Close Preview
                            </Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

// ────────────────────────────────────────────
// Section Field Editor
// ────────────────────────────────────────────

function CardEditor({
    card,
    index,
    onChange,
    onRemove,
    pageSlug,
    sectionId,
}: {
    card: Record<string, unknown>
    index: number
    onChange: (idx: number, updated: Record<string, unknown>) => void
    onRemove: (idx: number) => void
    pageSlug: string
    sectionId: string
}) {
    const set = (key: string, value: unknown) =>
        onChange(index, { ...card, [key]: value })

    return (
        <div className="relative border border-brand-primary-500/10 rounded-xl p-4 bg-brand-primary-500/[0.02] space-y-3 group">
            <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2 text-xs text-brand-primary-900/40">
                    <GripVertical className="w-3 h-3" />
                    <span>Card {index + 1}</span>
                </div>
                <button
                    type="button"
                    onClick={() => onRemove(index)}
                    className="p-1 rounded text-brand-primary-900/40 hover:text-red-500 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all font-medium"
                >
                    <Trash2 className="w-3 h-3" />
                </button>
            </div>
            <Input
                value={(card.title as string) ?? ''}
                onChange={(e) => set('title', e.target.value)}
                placeholder="Title"
                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
            />
            <textarea
                value={(card.description as string) ?? ''}
                onChange={(e) => set('description', e.target.value)}
                placeholder="Description"
                rows={2}
                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
            />
            {card.tag !== undefined && (
                <Input
                    value={(card.tag as string) ?? ''}
                    onChange={(e) => set('tag', e.target.value)}
                    placeholder="Tag"
                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                />
            )}
            {card.icon !== undefined && (
                <Input
                    value={(card.icon as string) ?? ''}
                    onChange={(e) => set('icon', e.target.value)}
                    placeholder="Icon name (e.g. Globe)"
                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                />
            )}
            {card.imageUrl !== undefined && (
                <UploadThingField
                    value={(card.imageUrl as string) ?? ''}
                    onChange={(url) => set('imageUrl', url)}
                    label="Card Image"
                    endpoint="pageImage"
                    accept="image/*"
                    maxSize="20MB"
                />
            )}
            {/* Always show image upload for partnership-types */}
            {(pageSlug === 'partners' && sectionId === 'partnership-types') && (
                <UploadThingField
                    value={(card.imageUrl as string) ?? ''}
                    onChange={(url) => set('imageUrl', url)}
                    label="Card Image"
                    endpoint="pageImage"
                    accept="image/*"
                    maxSize="20MB"
                />
            )}
            {/* Always show image upload for services-grid cards */}
            {(pageSlug === 'landing' && sectionId === 'services-grid') && (
                <UploadThingField
                    value={(card.imageUrl as string) ?? ''}
                    onChange={(url) => set('imageUrl', url)}
                    label="Service Image"
                    endpoint="pageImage"
                    accept="image/*"
                    maxSize="20MB"
                />
            )}
            {/* Always show image upload for trust cards */}
            {(pageSlug === 'landing' && sectionId === 'trust') && (
                <UploadThingField
                    value={(card.imageUrl as string) ?? ''}
                    onChange={(url) => set('imageUrl', url)}
                    label="Trust Card Image"
                    endpoint="pageImage"
                    accept="image/*"
                    maxSize="20MB"
                />
            )}
            {card.link !== undefined && (
                <Input
                    value={(card.link as string) ?? ''}
                    onChange={(e) => set('link', e.target.value)}
                    placeholder="Link URL"
                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                />
            )}
            {Array.isArray(card.benefits) && (
                <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Benefits (one per line)
                    </label>
                    <textarea
                        value={(card.benefits as string[]).join('\n')}
                        onChange={(e) =>
                            set(
                                'benefits',
                                e.target.value.split('\n').filter((b) => b.trim()),
                            )
                        }
                        rows={3}
                        className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
                    />
                </div>
            )}
        </div>
    )
}

function SectionEditor({
    pageSlug,
    sectionId,
    initialContent,
    onSaved,
}: {
    pageSlug: string
    sectionId: string
    initialContent: SectionContent
    onSaved: () => void
}) {
    const [content, setContent] = useState<Record<string, unknown>>(
        initialContent as Record<string, unknown>,
    )
    const [isPending, startTransition] = useTransition()
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>(
        'idle',
    )

    // Debug: Log the content structure
    console.log('SectionEditor content:', { pageSlug, sectionId, content })
    console.log('Content keys:', Object.keys(content))
    console.log('Full content:', content)

    const set = useCallback(
        (key: string, value: unknown) => {
            setContent((prev) => ({ ...prev, [key]: value }))
            setSaveStatus('idle')
        },
        [],
    )

    const handleSave = () => {
        startTransition(async () => {
            const result = await updateSectionAction(pageSlug, sectionId, content)
            if (result?.success) {
                setSaveStatus('saved')
                onSaved()
                setTimeout(() => setSaveStatus('idle'), 2000)
            } else {
                setSaveStatus('error')
            }
        })
    }

    // CTA editor helper
    const renderCTA = (key: string, label: string) => {
        const cta = (content[key] as { text?: string; url?: string }) ?? {}
        if (!content[key] && key !== 'primaryCTA' && key !== 'secondaryCTA')
            return null
        return (
            <div className="space-y-2 bg-brand-primary-500/5 p-3 rounded-xl border border-brand-primary-500/10">
                <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                    {label}
                </label>
                <div className="grid grid-cols-2 gap-2">
                    <Input
                        value={cta.text ?? ''}
                        onChange={(e) =>
                            set(key, { ...cta, text: e.target.value })
                        }
                        placeholder="Button text"
                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9 placeholder:text-brand-primary-900/40"
                    />
                    <Input
                        value={cta.url ?? ''}
                        onChange={(e) =>
                            set(key, { ...cta, url: e.target.value })
                        }
                        placeholder="URL"
                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9 placeholder:text-brand-primary-900/40"
                    />
                </div>
            </div>
        )
    }

    const cards = Array.isArray(content.cards)
        ? (content.cards as Record<string, unknown>[])
        : []
    const steps = Array.isArray(content.steps)
        ? (content.steps as Record<string, unknown>[])
        : []
    const stats = Array.isArray(content.stats)
        ? (content.stats as Record<string, unknown>[])
        : []
    const tiers = Array.isArray(content.tiers)
        ? (content.tiers as Record<string, unknown>[])
        : []
    const contactItems = Array.isArray(content.contactItems)
        ? (content.contactItems as Record<string, unknown>[])
        : []

    // Debug: Log the cards structure
    console.log('Cards structure:', cards)
    console.log('First card keys:', cards.length > 0 ? Object.keys(cards[0]) : 'No cards')
    console.log('First card:', cards[0])
    console.log('Has imageUrl in cards:', cards.some(card => 'imageUrl' in card))
    console.log('Has imageUrl in content:', 'imageUrl' in content)

    return (
        <div className="space-y-5">
            {/* Conditional hiding for Landing Hero description */}
            {content.badge !== undefined && (
                <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Badge
                    </label>
                    <Input
                        value={(content.badge as string) ?? ''}
                        onChange={(e) => set('badge', e.target.value)}
                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-10"
                    />
                </div>
            )}
            {content.title !== undefined && (
                <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Title
                    </label>
                    <Input
                        value={(content.title as string) ?? ''}
                        onChange={(e) => set('title', e.target.value)}
                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-10 font-medium"
                    />
                </div>
            )}
            {content.subtitle !== undefined && (
                <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Subtitle
                    </label>
                    <Input
                        value={(content.subtitle as string) ?? ''}
                        onChange={(e) => set('subtitle', e.target.value)}
                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-10"
                    />
                </div>
            )}
            {content.description !== undefined &&
                !(pageSlug === 'landing' && sectionId === 'hero') && (
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                            Description
                        </label>
                        <textarea
                            value={(content.description as string) ?? ''}
                            onChange={(e) => set('description', e.target.value)}
                            rows={4}
                            className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
                        />
                    </div>
                )}
            {content.body !== undefined && (
                <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Body
                    </label>
                    <textarea
                        value={(content.body as string) ?? ''}
                        onChange={(e) => set('body', e.target.value)}
                        rows={5}
                        className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
                    />
                </div>
            )}
            {content.imageUrl !== undefined && (
                <UploadThingField
                    value={(content.imageUrl as string) ?? ''}
                    onChange={(url) => set('imageUrl', url)}
                    label="Image URL"
                    endpoint="pageImage"
                    accept="image/*"
                    maxSize="20MB"
                />
            )}
            {/* Always show image upload for hero sections */}
            {sectionId === 'hero' && (
                <UploadThingField
                    value={(content.imageUrl as string) ?? ''}
                    onChange={(url) => set('imageUrl', url)}
                    label="Hero Image"
                    endpoint="pageImage"
                    accept="image/*"
                    maxSize="20MB"
                />
            )}
            {/* Video Upload field for hero sections */}
            {(pageSlug === 'landing' && sectionId === 'hero') && (
                <UploadThingField
                    value={(content.videoUrl as string) ?? ''}
                    onChange={(url) => set('videoUrl', url)}
                    label="Video"
                    endpoint="pageVideo"
                    accept="video/*"
                    maxSize="50MB"
                />
            )}

            {/* CTAs */}
            {content.primaryCTA !== undefined && renderCTA('primaryCTA', 'Primary CTA')}
            {content.secondaryCTA !== undefined &&
                renderCTA('secondaryCTA', 'Secondary CTA')}

            {/* Stats */}
            {(stats.length > 0 || (pageSlug === 'landing' && sectionId === 'hero')) && (
                <div className="space-y-3">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Stats
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                        {(stats.length > 0 ? stats : [
                            { value: "10K+", label: "Members", icon: "Users" },
                            { value: "500+", label: "Partnerships", icon: "Handshake" },
                            { value: "50+", label: "Countries", icon: "Globe" }
                        ]).map((stat, i) => (
                            <div
                                key={i}
                                className="flex gap-2 bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-lg p-3"
                            >
                                <Input
                                    value={(stat.value as string) ?? ''}
                                    onChange={(e) => {
                                        const updated = [...stats]
                                        if (updated.length === 0) {
                                            // Initialize stats array if it doesn't exist
                                            const newStats = [
                                                { value: "10K+", label: "Members", icon: "Users" },
                                                { value: "500+", label: "Partnerships", icon: "Handshake" },
                                                { value: "50+", label: "Countries", icon: "Globe" }
                                            ]
                                            newStats[i] = { ...newStats[i], value: e.target.value }
                                            set('stats', newStats)
                                        } else {
                                            updated[i] = { ...stat, value: e.target.value }
                                            set('stats', updated)
                                        }
                                    }}
                                    placeholder="Value"
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                />
                                <Input
                                    value={(stat.label as string) ?? ''}
                                    onChange={(e) => {
                                        const updated = [...stats]
                                        if (updated.length === 0) {
                                            const newStats = [
                                                { value: "10K+", label: "Members", icon: "Users" },
                                                { value: "500+", label: "Partnerships", icon: "Handshake" },
                                                { value: "50+", label: "Countries", icon: "Globe" }
                                            ]
                                            newStats[i] = { ...newStats[i], label: e.target.value }
                                            set('stats', newStats)
                                        } else {
                                            updated[i] = { ...stat, label: e.target.value }
                                            set('stats', updated)
                                        }
                                    }}
                                    placeholder="Label"
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                />
                                <select
                                    value={(stat.icon as string) ?? 'Users'}
                                    onChange={(e) => {
                                        const updated = [...stats]
                                        if (updated.length === 0) {
                                            const newStats = [
                                                { value: "10K+", label: "Members", icon: "Users" },
                                                { value: "500+", label: "Partnerships", icon: "Handshake" },
                                                { value: "50+", label: "Countries", icon: "Globe" }
                                            ]
                                            newStats[i] = { ...newStats[i], icon: e.target.value }
                                            set('stats', newStats)
                                        } else {
                                            updated[i] = { ...stat, icon: e.target.value }
                                            set('stats', updated)
                                        }
                                    }}
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9 px-2"
                                >
                                    <option value="Users">Users</option>
                                    <option value="Handshake">Handshake</option>
                                    <option value="Globe">Globe</option>
                                </select>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Steps */}
            {steps.length > 0 && (
                <div className="space-y-3">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Steps
                    </label>
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className="border border-brand-primary-500/10 rounded-xl p-3 bg-brand-primary-500/5 space-y-2"
                        >
                            <div className="flex items-center gap-2 text-xs text-brand-primary-900/40 mb-1">
                                <span>Step {i + 1}</span>
                            </div>
                            <Input
                                value={(step.title as string) ?? ''}
                                onChange={(e) => {
                                    const updated = [...steps]
                                    updated[i] = { ...step, title: e.target.value }
                                    set('steps', updated)
                                }}
                                placeholder="Step title"
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                            />
                            <textarea
                                value={(step.description as string) ?? ''}
                                onChange={(e) => {
                                    const updated = [...steps]
                                    updated[i] = { ...step, description: e.target.value }
                                    set('steps', updated)
                                }}
                                placeholder="Step description"
                                rows={2}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
                            />
                        </div>
                    ))}
                </div>
            )}

            {/* Tiers */}
            {tiers.length > 0 && (
                <div className="space-y-3">
                    <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                        Membership Tiers
                    </label>
                    {tiers.map((tier, i) => (
                        <div
                            key={i}
                            className="border border-brand-primary-500/10 rounded-xl p-4 bg-brand-primary-500/5 space-y-3"
                        >
                            <div className="grid grid-cols-3 gap-2">
                                <Input
                                    value={(tier.name as string) ?? ''}
                                    onChange={(e) => {
                                        const updated = [...tiers]
                                        updated[i] = { ...tier, name: e.target.value }
                                        set('tiers', updated)
                                    }}
                                    placeholder="Tier name"
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                />
                                <Input
                                    value={(tier.price as string) ?? ''}
                                    onChange={(e) => {
                                        const updated = [...tiers]
                                        updated[i] = { ...tier, price: e.target.value }
                                        set('tiers', updated)
                                    }}
                                    placeholder="Price"
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                />
                                <Input
                                    value={(tier.period as string) ?? ''}
                                    onChange={(e) => {
                                        const updated = [...tiers]
                                        updated[i] = { ...tier, period: e.target.value }
                                        set('tiers', updated)
                                    }}
                                    placeholder="Period"
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] text-brand-primary-900/40 uppercase px-1">
                                    Features (one per line)
                                </label>
                                <textarea
                                    value={
                                        Array.isArray(tier.features)
                                            ? (tier.features as string[]).join('\n')
                                            : ''
                                    }
                                    onChange={(e) => {
                                        const updated = [...tiers]
                                        updated[i] = {
                                            ...tier,
                                            features: e.target.value
                                                .split('\n')
                                                .filter((f) => f.trim()),
                                        }
                                        set('tiers', updated)
                                    }}
                                    rows={4}
                                    className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Contact Items */}
            {contactItems.length > 0 && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                            Contact Information ({contactItems.length})
                        </label>
                        <button
                            type="button"
                            onClick={() =>
                                set('contactItems', [
                                    ...contactItems,
                                    { type: 'location', label: '', value: '', latitude: undefined, longitude: undefined },
                                ])
                            }
                            className="text-[10px] text-brand-primary-400 hover:text-brand-primary-300 flex items-center gap-1"
                        >
                            <Plus className="w-3 h-3" /> Add Contact Item
                        </button>
                    </div>
                    {contactItems.map((item, i) => (
                        <div
                            key={i}
                            className="border border-brand-primary-500/10 rounded-xl p-3 bg-brand-primary-500/5 space-y-2 relative"
                        >
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2 text-xs text-brand-primary-900/40">
                                    <GripVertical className="w-3 h-3" />
                                    <span>Contact Item {i + 1}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        set(
                                            'contactItems',
                                            contactItems.filter((_, j) => j !== i),
                                        )
                                    }}
                                    className="p-1 rounded text-brand-primary-900/40 hover:text-red-500 hover:bg-red-500/10 opacity-100 transition-all font-medium"
                                >
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                            <Input
                                value={(item.type as string) ?? ''}
                                onChange={(e) => {
                                    const updated = [...contactItems]
                                    updated[i] = { ...item, type: e.target.value }
                                    set('contactItems', updated)
                                }}
                                placeholder="Type (email, phone, location, hours)"
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                            />
                            <Input
                                value={(item.label as string) ?? ''}
                                onChange={(e) => {
                                    const updated = [...contactItems]
                                    updated[i] = { ...item, label: e.target.value }
                                    set('contactItems', updated)
                                }}
                                placeholder="Label"
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                            />
                            <textarea
                                value={(item.value as string) ?? ''}
                                onChange={(e) => {
                                    const updated = [...contactItems]
                                    updated[i] = { ...item, value: e.target.value }
                                    set('contactItems', updated)
                                }}
                                placeholder="Value"
                                rows={2}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg px-3 py-2 text-sm resize-none"
                            />
                            {/* Only show phone field for phone type */}
                            {(item.type === 'phone' || item.type === 'telephone') && (
                                <Input
                                    type="tel"
                                    value={(item.phoneNumber as string) ?? ''}
                                    onChange={(e) => {
                                        const updated = [...contactItems]
                                        updated[i] = { ...item, phoneNumber: e.target.value }
                                        set('contactItems', updated)
                                    }}
                                    placeholder="Phone Number (e.g., +251 123 4567)"
                                    className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                />
                            )}

                            {/* Only show lat/lng fields for location type */}
                            {(item.type === 'location' || item.type === 'address' || item.type === 'office') && (
                                <div className="grid grid-cols-2 gap-2">
                                    <Input
                                        type="number"
                                        step="any"
                                        value={(item.latitude as number) ?? ''}
                                        onChange={(e) => {
                                            const updated = [...contactItems]
                                            updated[i] = { ...item, latitude: e.target.value ? parseFloat(e.target.value) : undefined }
                                            set('contactItems', updated)
                                        }}
                                        placeholder="Latitude"
                                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                    />
                                    <Input
                                        type="number"
                                        step="any"
                                        value={(item.longitude as number) ?? ''}
                                        onChange={(e) => {
                                            const updated = [...contactItems]
                                            updated[i] = { ...item, longitude: e.target.value ? parseFloat(e.target.value) : undefined }
                                            set('contactItems', updated)
                                        }}
                                        placeholder="Longitude"
                                        className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-9"
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Cards */}
            {cards.length > 0 && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
                            Cards ({cards.length})
                        </label>
                        <button
                            type="button"
                            onClick={() =>
                                set('cards', [
                                    ...cards,
                                    { title: '', description: '', icon: '', tag: '', imageUrl: '', link: '', benefits: [] },
                                ])
                            }
                            className="text-[10px] text-brand-primary-400 hover:text-brand-primary-300 flex items-center gap-1"
                        >
                            <Plus className="w-3 h-3" /> Add Card
                        </button>
                    </div>
                    {cards.map((card, i) => (
                        <CardEditor
                            key={i}
                            card={card}
                            index={i}
                            pageSlug={pageSlug}
                            sectionId={sectionId}
                            onChange={(idx, updated) => {
                                const newCards = [...cards]
                                newCards[idx] = updated
                                set('cards', newCards)
                            }}
                            onRemove={(idx) => {
                                set(
                                    'cards',
                                    cards.filter((_, j) => j !== idx),
                                )
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Save button */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-brand-primary-500/10">
                {saveStatus === 'saved' && (
                    <span className="text-xs text-green-400">✓ Saved</span>
                )}
                {saveStatus === 'error' && (
                    <span className="text-xs text-red-400">Save failed</span>
                )}
                <Button
                    onClick={handleSave}
                    disabled={isPending}
                    className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-lg shadow-brand-primary-500/20 h-9 px-6 font-bold transition-all active:scale-[0.98]"
                >
                    <Save className="w-3.5 h-3.5 mr-2" />
                    {isPending ? 'Saving...' : 'Save Section'}
                </Button>
            </div>
        </div>
    )
}

// ────────────────────────────────────────────
// Main PagesSection Component
// ────────────────────────────────────────────

export function PagesSection() {
    const queryClient = useQueryClient()
    const [selectedPage, setSelectedPage] = useState<PageSlug | null>(null)
    const [expandedSection, setExpandedSection] = useState<string | null>(null)

    const pagesQuery = useQuery({
        queryKey: ['admin-pages'],
        queryFn: () => listPagesAction(),
    })

    const sectionsQuery = useQuery({
        queryKey: ['admin-page-sections', selectedPage],
        queryFn: () =>
            selectedPage ? getPageSectionsAction(selectedPage) : Promise.resolve([]),
        enabled: !!selectedPage,
    })

    const pageDbData = pagesQuery.data ?? []

    // Build page list: always show all known pages
    const pageList = PAGE_SLUGS.map((slug) => {
        const db = pageDbData.find((p) => p.pageSlug === slug)
        return {
            slug,
            label: PAGE_LABELS[slug],
            sectionCount: PAGE_SECTIONS[slug].length,
            dbSectionCount: db?.sectionCount ?? 0,
            lastUpdated: db?.lastUpdated ?? null,
        }
    })

    const sections = sectionsQuery.data ?? []
    const pageSectionIds = selectedPage ? PAGE_SECTIONS[selectedPage] : []

    const handleBack = () => {
        setSelectedPage(null)
        setExpandedSection(null)
    }

    if (selectedPage) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleBack}
                        className="p-2 rounded-lg text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-brand-primary-900">
                            {PAGE_LABELS[selectedPage]}
                        </h2>
                        <p className="text-sm text-brand-primary-900/60">
                            Edit section content for this page
                        </p>
                    </div>
                </div>

                {sectionsQuery.isLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
                    </div>
                ) : (
                    <div className="space-y-3">
                        {pageSectionIds.map((sectionId: string) => {
                            const dbSection = sections.find(
                                (s) => s.sectionId === sectionId,
                            )
                            const isExpanded = expandedSection === sectionId
                            const hasContent = !!dbSection

                            return (
                                <div
                                    key={sectionId}
                                    className="border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.02] overflow-hidden"
                                >
                                    <button
                                        onClick={() =>
                                            setExpandedSection(isExpanded ? null : sectionId)
                                        }
                                        className="w-full flex items-center justify-between p-5 hover:bg-brand-primary-500/5 transition-colors text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`w-2 h-2 rounded-full ${hasContent ? 'bg-green-500' : 'bg-brand-primary-900/20'}`}
                                            />
                                            <div>
                                                <span className="text-brand-primary-900 font-medium">
                                                    {SECTION_LABELS[sectionId] ?? sectionId}
                                                </span>
                                                <span className="text-xs text-brand-primary-900/40 ml-3">
                                                    {sectionId}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {!hasContent && (
                                                <span className="text-[10px] text-yellow-600 bg-yellow-500/10 px-2 py-0.5 rounded-full border border-yellow-500/20">
                                                    Not seeded
                                                </span>
                                            )}
                                            <ChevronRight
                                                className={`w-4 h-4 text-brand-primary-900/40 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                                            />
                                        </div>
                                    </button>

                                    {isExpanded && dbSection && (
                                        <div className="px-5 pb-5 border-t border-brand-primary-500/5">
                                            <div className="pt-4">
                                                <SectionEditor
                                                    pageSlug={selectedPage}
                                                    sectionId={sectionId}
                                                    initialContent={dbSection.content as SectionContent}
                                                    onSaved={() => {
                                                        queryClient.invalidateQueries({
                                                            queryKey: [
                                                                'admin-page-sections',
                                                                selectedPage,
                                                            ],
                                                        })
                                                        queryClient.invalidateQueries({
                                                            queryKey: ['admin-pages'],
                                                        })
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {isExpanded && !dbSection && (
                                        <div className="px-5 pb-5 border-t border-brand-primary-500/5">
                                            <div className="pt-4 text-center py-8">
                                                <p className="text-sm text-brand-gray-70 mb-3">
                                                    This section hasn&apos;t been seeded yet. Run the seed script
                                                    to populate it.
                                                </p>
                                                <code className="text-xs text-brand-primary-400 bg-brand-primary-500/10 px-3 py-1.5 rounded-lg border border-brand-primary-500/20">
                                                    node scripts/seed-page-content.mjs
                                                </code>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        )
    }

    // Page list view
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h2 className="text-xl font-bold text-brand-primary-900">Page Content</h2>
                <p className="text-sm text-brand-primary-900/60">
                    Edit text and images for each page section.
                </p>
            </div>

            {pagesQuery.isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {pageList.map((page) => (
                        <button
                            key={page.slug}
                            onClick={() => setSelectedPage(page.slug)}
                            className="group text-left p-6 border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.02] hover:bg-brand-primary-500/5 hover:border-brand-primary-500/30 transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-10 h-10 rounded-xl bg-brand-primary-500/10 border border-brand-primary-500/20 flex items-center justify-center text-brand-primary-400 group-hover:bg-brand-primary-500/20 transition-colors">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <ChevronRight className="w-4 h-4 text-brand-primary-900/40 group-hover:text-brand-primary-400 group-hover:translate-x-1 transition-all" />
                            </div>

                            <h3 className="text-brand-primary-900 font-semibold mb-1 group-hover:text-brand-primary-500 transition-colors">
                                {page.label}
                            </h3>

                            <div className="flex items-center gap-3 text-xs text-brand-primary-900/60">
                                <span>{page.sectionCount} sections</span>
                                {page.dbSectionCount > 0 && (
                                    <>
                                        <span className="w-1 h-1 rounded-full bg-brand-primary-900/20" />
                                        <span className="text-brand-primary-500 font-medium">
                                            {page.dbSectionCount} in DB
                                        </span>
                                    </>
                                )}
                            </div>

                            {page.lastUpdated && (
                                <p className="text-[10px] text-brand-primary-900/40 mt-2">
                                    Updated:{' '}
                                    {new Date(page.lastUpdated).toLocaleDateString()}
                                </p>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
