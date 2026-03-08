'use client'

import React, { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, Eye, Save, X } from 'lucide-react'
import { generateReactHelpers } from '@uploadthing/react'
import { uploadRouter } from '@/lib/uploadthing'
import type { UploadRouter } from '@/lib/uploadthing'

const { useUploadThing } = generateReactHelpers<UploadRouter>()

interface SiteSettings {
  logoUrl?: string
  logoAlt?: string
  faviconUrl?: string
}

function ImageUploadField({
  value,
  onChange,
  label,
}: {
  value: string
  onChange: (url: string) => void
  label: string
}) {
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false)
  
  const { startUpload, isUploading } = useUploadThing(
    'pageImage',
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
              accept="image/*"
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
        <div className={`fixed inset-0 z-50 flex items-center justify-center ${previewDialogOpen ? 'block' : 'hidden'}`}>
          <div className="absolute inset-0 bg-black/50" onClick={() => setPreviewDialogOpen(false)} />
          <div className="relative bg-white rounded-xl p-6 max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-brand-primary-900">{label} Preview</h3>
              <button
                onClick={() => setPreviewDialogOpen(false)}
                className="p-1 rounded-lg hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={value}
              alt={label}
              className="w-full h-96 object-contain rounded-lg border border-gray-200"
            />
            <div className="mt-4">
              <p className="text-sm text-gray-600 break-all">{value}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function SiteSettingsSection() {
  const [settings, setSettings] = useState<SiteSettings>({
    logoUrl: '/logo.png',
    logoAlt: 'Aloha Vista Logo',
    faviconUrl: '/favicon.ico',
  })
  const [isPending, startTransition] = useTransition()
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle')

  // Load current settings
  React.useEffect(() => {
    fetchSiteSettings()
  }, [])

  const fetchSiteSettings = async () => {
    try {
      const response = await fetch('/api/site-settings')
      const result = await response.json()
      
      if (result.success && result.data) {
        setSettings(result.data)
      }
    } catch (error) {
      console.error('Error fetching site settings:', error)
    }
  }

  const set = (key: keyof SiteSettings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setSaveStatus('idle')
  }

  const handleSave = () => {
    startTransition(async () => {
      try {
        const response = await fetch('/api/site-settings', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(settings),
        })

        const result = await response.json()
        
        if (result?.success) {
          setSaveStatus('saved')
          setTimeout(() => setSaveStatus('idle'), 2000)
        } else {
          setSaveStatus('error')
        }
      } catch (error) {
        console.error('Error saving site settings:', error)
        setSaveStatus('error')
      }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-brand-primary-900">Site Settings</h2>
        <p className="text-sm text-brand-primary-900/60">
          Manage global site assets like logo and favicon.
        </p>
      </div>

      <Card className="bg-white border border-brand-primary-500/10">
        <CardHeader>
          <CardTitle className="text-brand-primary-900">Logo & Branding</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <ImageUploadField
            value={settings.logoUrl || ''}
            onChange={(url) => set('logoUrl', url)}
            label="Logo URL"
          />
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold text-brand-primary-900/40 uppercase px-1">
              Logo Alt Text
            </label>
            <Input
              value={settings.logoAlt || ''}
              onChange={(e) => set('logoAlt', e.target.value)}
              placeholder="Logo alt text for accessibility"
              className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-sm h-10"
            />
          </div>

          <ImageUploadField
            value={settings.faviconUrl || ''}
            onChange={(url) => set('faviconUrl', url)}
            label="Favicon URL"
          />

          <div className="flex items-center gap-3 pt-4">
            <Button
              onClick={handleSave}
              disabled={isPending}
              className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              {isPending ? 'Saving...' : 'Save Changes'}
            </Button>
            
            {saveStatus === 'saved' && (
              <span className="text-sm text-green-600">Changes saved successfully!</span>
            )}
            {saveStatus === 'error' && (
              <span className="text-sm text-red-600">Failed to save changes</span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
