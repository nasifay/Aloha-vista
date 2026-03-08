import { z } from 'zod'

const UrlSchema = z
  .string()
  .trim()
  .refine((value) => /^https?:\/\/\S+$/i.test(value), 'Must be a valid URL')

const SocialMediaPlatformSchema = z.enum(['linkedin', 'twitter', 'facebook', 'instagram', 'youtube', 'github'])

export const SocialMediaLinkSchema = z.object({
  platform: SocialMediaPlatformSchema,
  url: UrlSchema,
  enabled: z.boolean().default(true),
  order: z.number().int().min(0).default(0),
})

export const SocialMediaFormSchema = z.object({
  links: z.array(SocialMediaLinkSchema).min(0),
})

export type SocialMediaLinkFormValues = z.infer<typeof SocialMediaFormSchema>
export type SocialMediaPlatform = z.infer<typeof SocialMediaPlatformSchema>
