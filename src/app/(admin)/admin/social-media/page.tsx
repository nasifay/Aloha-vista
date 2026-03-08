'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  GripVertical, 
  ExternalLink,
  ToggleLeft,
  ToggleRight
} from 'lucide-react'
// import { toast } from 'sonner'

const toast = {
  success: (message: string) => alert(message),
  error: (message: string) => alert(message),
}

import type { SocialMediaLink } from '@/lib/social-media'
import { getEnabledSocialMediaLinks } from '@/lib/social-media'

const platformIcons = {
  linkedin: '🔗',
  twitter: '🐦',
  facebook: '📘',
  instagram: '📷',
  youtube: '📺',
  github: '🐙',
}

const platformColors = {
  linkedin: 'bg-blue-50 border-blue-200 text-blue-700',
  twitter: 'bg-sky-50 border-sky-200 text-sky-700',
  facebook: 'bg-indigo-50 border-indigo-200 text-indigo-700',
  instagram: 'bg-pink-50 border-pink-200 text-pink-700',
  youtube: 'bg-red-50 border-red-200 text-red-700',
  github: 'bg-gray-50 border-gray-200 text-gray-700',
}

const SocialMediaManagement = () => {
  const [links, setLinks] = useState<SocialMediaLink[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingData, setEditingData] = useState<Partial<SocialMediaLink>>({})
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [newLink, setNewLink] = useState<Partial<SocialMediaLink>>({
    platform: 'linkedin',
    url: '',
    enabled: true,
    order: 0,
  })

  useEffect(() => {
    fetchLinks()
  }, [])

  const fetchLinks = async () => {
    try {
      const response = await fetch('/api/social-media')
      const data = await response.json()
      setLinks(data)
    } catch (error) {
      toast.error('Failed to fetch social media links')
    } finally {
      setLoading(false)
    }
  }

  const handleAddLink = async () => {
    try {
      const response = await fetch('/api/social-media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLink),
      })

      if (response.ok) {
        toast.success('Social media link added successfully')
        setNewLink({ platform: 'linkedin', url: '', enabled: true, order: 0 })
        setIsAddingNew(false)
        fetchLinks()
      } else {
        toast.error('Failed to add social media link')
      }
    } catch (error) {
      toast.error('Failed to add social media link')
    }
  }

  const handleUpdateLink = async (id: string) => {
    try {
      const response = await fetch('/api/social-media', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...editingData }),
      })

      if (response.ok) {
        toast.success('Social media link updated successfully')
        setEditingId(null)
        setEditingData({})
        fetchLinks()
      } else {
        toast.error('Failed to update social media link')
      }
    } catch (error) {
      toast.error('Failed to update social media link')
    }
  }

  const handleDeleteLink = async (id: string) => {
    if (!confirm('Are you sure you want to delete this social media link?')) return

    try {
      const response = await fetch(`/api/social-media?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('Social media link deleted successfully')
        fetchLinks()
      } else {
        toast.error('Failed to delete social media link')
      }
    } catch (error) {
      toast.error('Failed to delete social media link')
    }
  }

  const handleToggleEnabled = async (id: string, enabled: boolean) => {
    try {
      const response = await fetch('/api/social-media', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, enabled }),
      })

      if (response.ok) {
        fetchLinks()
      } else {
        toast.error('Failed to update social media link')
      }
    } catch (error) {
      toast.error('Failed to update social media link')
    }
  }

  const handleReorder = async (dragIndex: number, hoverIndex: number) => {
    const reorderedLinks = [...links]
    const [draggedItem] = reorderedLinks.splice(dragIndex, 1)
    reorderedLinks.splice(hoverIndex, 0, draggedItem)

    const updates = reorderedLinks.map((link, index) => ({
      id: link._id.toString(),
      order: index,
    }))

    try {
      const response = await fetch('/api/social-media/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        setLinks(reorderedLinks)
      } else {
        toast.error('Failed to reorder social media links')
      }
    } catch (error) {
      toast.error('Failed to reorder social media links')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Social Media Management</h1>
          <p className="text-gray-600 mt-1">Manage footer social media links</p>
        </div>
        <button
          onClick={() => setIsAddingNew(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Link
        </button>
      </div>

      <AnimatePresence>
        {isAddingNew && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-gray-200 rounded-lg p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Add New Social Media Link</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Platform
                </label>
                <select
                  value={newLink.platform}
                  onChange={(e) => setNewLink({ ...newLink, platform: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="linkedin">LinkedIn</option>
                  <option value="twitter">Twitter</option>
                  <option value="facebook">Facebook</option>
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                  <option value="github">GitHub</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL
                </label>
                <input
                  type="url"
                  value={newLink.url}
                  onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={handleAddLink}
                disabled={!newLink.url}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                Save Link
              </button>
              <button
                onClick={() => {
                  setIsAddingNew(false)
                  setNewLink({ platform: 'linkedin', url: '', enabled: true, order: 0 })
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {links.length === 0 ? (
          <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
            <p className="text-gray-500">No social media links found. Add your first link above.</p>
          </div>
        ) : (
          links.map((link, index) => (
            <motion.div
              key={link._id.toString()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 cursor-move">
                  <GripVertical className="w-5 h-5 text-gray-400" />
                  <span className="text-xl">{platformIcons[link.platform]}</span>
                </div>
                
                <div className="flex-1">
                  {editingId === link._id.toString() ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <select
                        value={editingData.platform || link.platform}
                        onChange={(e) => setEditingData({ ...editingData, platform: e.target.value as any })}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="linkedin">LinkedIn</option>
                        <option value="twitter">Twitter</option>
                        <option value="facebook">Facebook</option>
                        <option value="instagram">Instagram</option>
                        <option value="youtube">YouTube</option>
                        <option value="github">GitHub</option>
                      </select>
                      <input
                        type="url"
                        value={editingData.url || link.url}
                        onChange={(e) => setEditingData({ ...editingData, url: e.target.value })}
                        placeholder="https://..."
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${platformColors[link.platform]}`}>
                        {link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
                      </span>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                      >
                        {link.url}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleEnabled(link._id.toString(), !link.enabled)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {link.enabled ? (
                      <ToggleRight className="w-5 h-5 text-green-600" />
                    ) : (
                      <ToggleLeft className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {editingId === link._id.toString() ? (
                    <>
                      <button
                        onClick={() => handleUpdateLink(link._id.toString())}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Save className="w-4 h-4 text-green-600" />
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null)
                          setEditingData({})
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-600" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(link._id.toString())
                          setEditingData({})
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-blue-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteLink(link._id.toString())}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default SocialMediaManagement
