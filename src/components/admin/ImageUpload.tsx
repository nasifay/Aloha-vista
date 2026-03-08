'use client'

import { useCallback, useState } from 'react'
import { useUploadThing } from '@/utils/uploadthing'
import { X, Image as ImageIcon, Upload, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  value: string
  onChange: (url: string) => void
  route?: 'insightImage' | 'testimonialAvatar' | 'partnerImage' | 'caseStudyImage' | 'eventImage'
}

export function ImageUpload({ value, onChange, route = 'insightImage' }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)

  const { startUpload, isUploading } = useUploadThing(route, {
    onClientUploadComplete: (res) => {
      if (res && res[0]?.ufsUrl) {
        onChange(res[0].ufsUrl)
      }
    },
    onUploadError: (error: Error) => {
      console.error('Upload error:', error)
      alert('Error uploading image. Please try again.')
    },
  })

  const onDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files?.[0]
      if (file) {
        await startUpload([file])
      }
    },
    [startUpload]
  )

  const onSelectFile = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        await startUpload([file])
      }
    },
    [startUpload]
  )

  if (value) {
    return (
      <div className="relative group w-full aspect-video rounded-xl overflow-hidden bg-white shadow-lg shadow-brand-primary-500/5 transition-all">
        <Image
          src={value}
          alt="Upload"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 cursor-pointer"
            title="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={cn(
        "relative w-full aspect-video rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-3 p-6 text-center cursor-pointer overflow-hidden",
        isDragging
          ? "border-brand-primary-500 bg-brand-primary-500/10"
          : "border-brand-primary-500/10 bg-brand-primary-500/5 hover:bg-brand-primary-500/[0.08] hover:border-brand-primary-500/20",
        isUploading && "pointer-events-none"
      )}
    >
      <input
        type="file"
        accept="image/*"
        onChange={onSelectFile}
        className="absolute inset-0 opacity-0 cursor-pointer"
        disabled={isUploading}
      />

      <div className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center transition-all",
        isDragging || isUploading ? "bg-brand-primary-500 text-white" : "bg-brand-primary-500/5 text-brand-primary-900/40"
      )}>
        {isUploading ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : isDragging ? (
          <Upload className="w-6 h-6" />
        ) : (
          <ImageIcon className="w-6 h-6" />
        )}
      </div>

      <div className="space-y-1">
        <p className="text-sm font-medium text-brand-primary-900">
          {isUploading ? 'Uploading image...' : isDragging ? 'Drop to upload' : 'Add hero image'}
        </p>
        <p className="text-xs text-brand-primary-900/40">
          JPG, PNG or WEBP {route === 'eventImage' ? '(max 16MB)' : '(max 4MB)'}
        </p>
      </div>

      {isUploading && (
        <div className="absolute bottom-0 left-0 h-1 bg-brand-primary-500 transition-all duration-300 animate-pulse w-full" />
      )}
    </div>
  )
}
