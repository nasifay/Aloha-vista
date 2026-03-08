import { z } from 'zod'

const UrlSchema = z
  .string()
  .trim()
  .refine((value) => /^https?:\/\/\S+$/i.test(value), 'Must be a valid URL')

export const PartnerFormSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  imageUrl: UrlSchema,
})

export type PartnerFormValues = z.infer<typeof PartnerFormSchema>
