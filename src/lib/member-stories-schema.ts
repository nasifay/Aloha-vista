import { z } from 'zod'

const MemberStoryKindSchema = z.enum(['video', 'text'])

const UrlSchema = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || /^https?:\/\/\S+$/i.test(value), 'Must be a valid URL')

const BaseSchema = z.object({
  kind: MemberStoryKindSchema,
  memberName: z.string().trim().min(1, 'Member name is required'),
  membershipType: z.string().trim().min(1, 'Membership type is required'),
  company: z.string().trim().optional(),
  storyTitle: z.string().trim().min(1, 'Story title is required'),
})

const VideoSchema = BaseSchema.extend({
  kind: z.literal('video'),
  story: z.string().trim().min(1, 'Story is required'),
  videoUrl: z.string().trim().min(1, 'Video URL is required'),
  thumbnailUrl: UrlSchema,
})

const TextSchema = BaseSchema.extend({
  kind: z.literal('text'),
  story: z.string().trim().min(1, 'Story is required'),
  avatarUrl: z.string().trim().min(1, 'Avatar URL is required'),
  featured: z.boolean().optional().default(false),
})

export const MemberStoryFormSchema = z.discriminatedUnion('kind', [
  VideoSchema,
  TextSchema,
])

export type MemberStoryFormValues = z.infer<typeof MemberStoryFormSchema>
export type MemberStoryKind = z.infer<typeof MemberStoryKindSchema>
