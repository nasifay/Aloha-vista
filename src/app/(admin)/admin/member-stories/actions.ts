'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentAdminSession } from '@/lib/auth-cookies'
import {
  createMemberStory,
  deleteMemberStory,
  getMemberStoryById,
  listMemberStories,
  updateMemberStory,
} from '@/lib/member-stories'
import { MemberStoryFormSchema } from '@/lib/member-stories-schema'

export async function createMemberStoryAction(formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  const kind = formData.get('kind') as 'video' | 'text'
  
  const parsed = MemberStoryFormSchema.safeParse({
    kind,
    memberName: formData.get('memberName'),
    membershipType: formData.get('membershipType'),
    company: formData.get('company'),
    storyTitle: formData.get('storyTitle'),
    story: formData.get('story'),
    ...(kind === 'video' 
      ? {
          videoUrl: formData.get('videoUrl'),
          thumbnailUrl: formData.get('thumbnailUrl'),
        }
      : {
          avatarUrl: formData.get('avatarUrl'),
          featured: formData.get('featured') === 'true',
        }
    ),
  })

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten() }
  }

  await createMemberStory(parsed.data)

  revalidatePath('/admin/dashboard')
  revalidatePath('/membership')
  revalidatePath('/')
  return { success: true }
}

export async function updateMemberStoryAction(id: string, formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  const existing = await getMemberStoryById(id)
  if (!existing) {
    throw new Error('Member story not found')
  }

  const kind = formData.get('kind') as 'video' | 'text'
  
  const parsed = MemberStoryFormSchema.safeParse({
    kind,
    memberName: formData.get('memberName'),
    membershipType: formData.get('membershipType'),
    company: formData.get('company'),
    storyTitle: formData.get('storyTitle'),
    story: formData.get('story'),
    ...(kind === 'video' 
      ? {
          videoUrl: formData.get('videoUrl'),
          thumbnailUrl: formData.get('thumbnailUrl'),
        }
      : {
          avatarUrl: formData.get('avatarUrl'),
          featured: formData.get('featured') === 'true',
        }
    ),
  })

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten() }
  }

  await updateMemberStory(id, parsed.data)

  revalidatePath('/admin/dashboard')
  revalidatePath('/membership')
  revalidatePath('/')
  return { success: true }
}

export async function deleteMemberStoryAction(id: string) {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  await deleteMemberStory(id)

  revalidatePath('/admin/dashboard')
  revalidatePath('/membership')
  revalidatePath('/')
  return { success: true }
}

export async function getMemberStoriesAction() {
  const result = await listMemberStories()
  const serialized = result.results.map((story) => ({
    ...story,
    _id: story._id.toString(),
    publishedAt: story.publishedAt?.toISOString() || new Date().toISOString(),
    createdAt: story.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: story.updatedAt?.toISOString() || new Date().toISOString(),
  }))
  return { results: serialized, total: result.total }
}
