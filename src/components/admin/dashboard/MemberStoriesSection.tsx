'use client'

import { useEffect, useState, useTransition } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Users,
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Video,
  FileText,
  Calendar,
  Star,
  Building,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  createMemberStoryAction,
  updateMemberStoryAction,
  deleteMemberStoryAction,
  getMemberStoriesAction,
} from '@/app/(admin)/admin/member-stories/actions'
import {
  MemberStoryFormSchema,
  type MemberStoryFormValues,
  type MemberStoryKind,
} from '@/lib/member-stories-schema'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { VideoUpload } from '@/components/admin/VideoUpload'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type MemberStory = {
  _id: string
  kind: MemberStoryKind
  memberName: string
  membershipType: string
  company?: string
  storyTitle: string
  story: string
  videoUrl?: string
  thumbnailUrl?: string
  avatarUrl?: string
  featured?: boolean
  publishedAt: string
  createdAt: string
  updatedAt: string
}

export function MemberStoriesSection() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingStory, setEditingStory] = useState<MemberStory | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [kindFilter, setKindFilter] = useState<MemberStoryKind | 'all'>('all')
  const [isPending, startTransition] = useTransition()

  const {
    data: storiesData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['member-stories'],
    queryFn: () => getMemberStoriesAction(),
  })

  const queryClient = useQueryClient()

  const form = useForm<MemberStoryFormValues>({
    resolver: zodResolver(MemberStoryFormSchema) as any,
    defaultValues: {
      kind: 'text' as const,
      memberName: '',
      membershipType: '',
      company: '',
      storyTitle: '',
      story: '',
      avatarUrl: '',
      featured: false,
    },
  })

  const kind = form.watch('kind')

  useEffect(() => {
    if (editingStory) {
      if (editingStory.kind === 'video') {
        form.reset({
          kind: 'video',
          memberName: editingStory.memberName,
          membershipType: editingStory.membershipType,
          company: editingStory.company || '',
          storyTitle: editingStory.storyTitle,
          story: editingStory.story,
          videoUrl: editingStory.videoUrl || '',
          thumbnailUrl: editingStory.thumbnailUrl || '',
        })
      } else {
        form.reset({
          kind: 'text',
          memberName: editingStory.memberName,
          membershipType: editingStory.membershipType,
          company: editingStory.company || '',
          storyTitle: editingStory.storyTitle,
          story: editingStory.story,
          avatarUrl: editingStory.avatarUrl || '',
          featured: editingStory.featured || false,
        })
      }
    } else {
      form.reset({
        kind: 'text',
        memberName: '',
        membershipType: '',
        company: '',
        storyTitle: '',
        story: '',
        avatarUrl: '',
        featured: false,
      })
    }
  }, [editingStory, form])

  const handleSubmit = (values: any) => {
    startTransition(async () => {
      const formData = new FormData()
      
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString())
        }
      })

      const result = editingStory
        ? await updateMemberStoryAction(editingStory._id, formData)
        : await createMemberStoryAction(formData)

      if (result.success) {
        setIsCreateDialogOpen(false)
        setEditingStory(null)
        form.reset()
        queryClient.invalidateQueries({ queryKey: ['member-stories'] })
      } else {
        console.error('Failed to save member story:', result.errors)
      }
    })
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this member story?')) {
      startTransition(async () => {
        await deleteMemberStoryAction(id)
        queryClient.invalidateQueries({ queryKey: ['member-stories'] })
      })
    }
  }

  const filteredStories = storiesData?.results.filter((story: MemberStory) => {
    const matchesSearch = 
      story.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.storyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.membershipType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (story.company?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
    
    const matchesKind = kindFilter === 'all' || story.kind === kindFilter
    
    return matchesSearch && matchesKind
  }) || []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-brand-primary-900">Social Proof</h2>
          <p className="text-brand-primary-900/60">
            Manage testimonials and "What Our Members Say" content
          </p>
        </div>
        <Button
          onClick={() => setIsCreateDialogOpen(true)}
          className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Testimonial
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-primary-900/40 w-4 h-4" />
          <Input
            placeholder="Search by name, title, membership type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={kindFilter} onValueChange={(value: any) => setKindFilter(value)}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="text">Text Stories</SelectItem>
            <SelectItem value="video">Video Stories</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stories List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
        </div>
      ) : filteredStories.length === 0 ? (
        <div className="text-center py-20">
          <Users className="w-16 h-16 text-brand-primary-900/20 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-brand-primary-900 mb-2">
            No testimonials found
          </h3>
          <p className="text-brand-primary-900/60 mb-4">
            Get started by adding your first testimonial
          </p>
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Testimonial
          </Button>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredStories.map((story: MemberStory) => (
            <div
              key={story._id}
              className="border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.02] p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-brand-primary-900">
                      {story.storyTitle}
                    </h3>
                    <Badge variant={story.kind === 'video' ? 'default' : 'secondary'}>
                      {story.kind === 'video' ? (
                        <><Video className="w-3 h-3 mr-1" /> Video</>
                      ) : (
                        <><FileText className="w-3 h-3 mr-1" /> Text</>
                      )}
                    </Badge>
                    {story.featured && (
                      <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                        <Star className="w-3 h-3 mr-1" /> Featured
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-brand-primary-900/60 mb-2">
                    <span className="font-medium text-brand-primary-900">{story.memberName}</span>
                    <span>•</span>
                    <span>{story.membershipType}</span>
                    {story.company && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {story.company}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-brand-primary-900/80 line-clamp-3">
                    {story.story}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingStory(story)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(story._id)}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-brand-primary-900/40">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(story.publishedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog
        open={isCreateDialogOpen || !!editingStory}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false)
            setEditingStory(null)
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingStory ? 'Edit Testimonial' : 'Add New Testimonial'}
            </DialogTitle>
            <DialogDescription>
              Add testimonials to feature in the "What Our Members Say" section.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <Controller
              name="kind"
              control={form.control}
              render={({ field }) => (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Story Type</label>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select story type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text Story</SelectItem>
                      <SelectItem value="video">Video Story</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name *</label>
                <Input
                  {...form.register('memberName')}
                  placeholder="John Doe"
                  className={form.formState.errors.memberName ? 'border-red-500' : ''}
                />
                {form.formState.errors.memberName && (
                  <p className="text-sm text-red-500">{form.formState.errors.memberName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Title/Role *</label>
                <Input
                  {...form.register('membershipType')}
                  placeholder="CEO, Founder, etc."
                  className={form.formState.errors.membershipType ? 'border-red-500' : ''}
                />
                {form.formState.errors.membershipType && (
                  <p className="text-sm text-red-500">{form.formState.errors.membershipType.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Company (Optional)</label>
              <Input
                {...form.register('company')}
                placeholder="Acme Corporation"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Testimonial *</label>
              <textarea
                {...form.register('story')}
                placeholder="Share their experience with Aloha Vista..."
                rows={4}
                className={`w-full p-3 border rounded-lg resize-none ${
                  form.formState.errors.story ? 'border-red-500' : 'border-brand-primary-500/20'
                }`}
              />
              {form.formState.errors.story && (
                <p className="text-sm text-red-500">{form.formState.errors.story.message}</p>
              )}
            </div>

            {kind === 'text' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Avatar URL *</label>
                  <Controller
                    name="avatarUrl"
                    control={form.control}
                    render={({ field }) => (
                      <ImageUpload
                        value={field.value}
                        onChange={field.onChange}
                        route="testimonialAvatar"
                      />
                    )}
                  />
                  {(form.formState.errors as any).avatarUrl && (
                    <p className="text-sm text-red-500">{(form.formState.errors as any).avatarUrl.message}</p>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Controller
                    name="featured"
                    control={form.control}
                    render={({ field }) => (
                      <input
                        type="checkbox"
                        id="featured"
                        checked={field.value}
                        onChange={field.onChange}
                        className="rounded"
                      />
                    )}
                  />
                  <label htmlFor="featured" className="text-sm font-medium">
                    Feature this testimonial on homepage
                  </label>
                </div>
              </>
            )}

            {kind === 'video' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Video URL *</label>
                  <Input
                    {...form.register('videoUrl')}
                    placeholder="https://example.com/video.mp4"
                    className={(form.formState.errors as any).videoUrl ? 'border-red-500' : ''}
                  />
                  {(form.formState.errors as any).videoUrl && (
                    <p className="text-sm text-red-500">{(form.formState.errors as any).videoUrl.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Thumbnail URL (Optional)</label>
                  <Controller
                    name="thumbnailUrl"
                    control={form.control}
                    render={({ field }) => (
                      <ImageUpload
                        value={field.value || ''}
                        onChange={field.onChange}
                        route="testimonialAvatar"
                      />
                    )}
                  />
                </div>
              </>
            )}

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white"
              >
                {isPending ? 'Saving...' : editingStory ? 'Update Testimonial' : 'Create Testimonial'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
