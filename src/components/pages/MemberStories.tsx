'use client'

import { useState, useEffect } from 'react'
import { Play, Star, Quote, Building2, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface MemberStory {
  _id: { toString(): string }
  kind: 'video' | 'text'
  memberName: string
  membershipType: string
  company?: string
  storyTitle: string
  story: string
  publishedAt: string
  videoUrl?: string
  thumbnailUrl?: string
  avatarUrl?: string
  featured?: boolean
}

interface MemberStoriesResponse {
  results: MemberStory[]
  total: number
}

interface MemberStoriesProps {
  featured?: boolean
  limit?: number
  showViewAll?: boolean
}

export function MemberStories({ featured = false, limit = 6, showViewAll = true }: MemberStoriesProps) {
  const [stories, setStories] = useState<MemberStory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStories = async () => {
      try {
        const url = featured 
          ? `/api/member-stories/featured?limit=${limit}`
          : '/api/member-stories'
        
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error('Failed to fetch stories')
        }
        
        const data = await response.json()
        setStories(Array.isArray(data) ? data : data.results)
      } catch (error) {
        console.error('Failed to load member stories:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStories()
  }, [featured, limit])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(limit)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-xl h-64 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded mb-1"></div>
          </div>
        ))}
      </div>
    )
  }

  if (stories.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No stories yet</h3>
        <p className="text-gray-600">Member stories will be displayed here soon.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story) => (
          <div
            key={story._id.toString()}
            className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
          >
            {/* Story Header */}
            <div className="relative h-48 bg-gradient-to-br from-brand-primary-500 to-brand-primary-600 overflow-hidden">
              {story.kind === 'video' ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  {story.thumbnailUrl ? (
                    <img
                      src={story.thumbnailUrl}
                      alt={story.storyTitle}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-white text-center">
                      <Play className="w-12 h-12 mx-auto mb-2 opacity-80" />
                      <p className="text-sm opacity-80">Video Story</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  {story.avatarUrl ? (
                    <img
                      src={story.avatarUrl}
                      alt={story.memberName}
                      className="w-20 h-20 rounded-full border-4 border-white object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                  )}
                </div>
              )}
              
              {'featured' in story && story.featured && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-yellow-500 text-white border-yellow-500">
                    <Star className="w-3 h-3 mr-1" />
                    Featured
                  </Badge>
                </div>
              )}
            </div>

            {/* Story Content */}
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-brand-primary-600 transition-colors">
                  {story.storyTitle}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <span className="font-medium">{story.memberName}</span>
                  <span>•</span>
                  <span>{story.membershipType}</span>
                </div>
                {story.company && (
                  <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                    <Building2 className="w-3 h-3" />
                    {story.company}
                  </div>
                )}
              </div>

              <p className="text-gray-700 line-clamp-4 mb-4">
                {story.story}
              </p>

              <div className="flex items-center justify-between">
                <Badge variant={story.kind === 'video' ? 'default' : 'secondary'} className="text-xs">
                  {story.kind === 'video' ? (
                    <><Play className="w-3 h-3 mr-1" /> Video</>
                  ) : (
                    <><Quote className="w-3 h-3 mr-1" /> Text</>
                  )}
                </Badge>
                <span className="text-xs text-gray-500">
                  {new Date(story.publishedAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Action Button */}
            {story.kind === 'video' && story.videoUrl && (
              <div className="px-6 pb-6">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => window.open(story.videoUrl, '_blank')}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Watch Story
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {showViewAll && !featured && (
        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Stories
          </Button>
        </div>
      )}
    </div>
  )
}
