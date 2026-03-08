import { z } from 'zod';

export const HeroImageSchema = z.object({
  _id: z.string().optional(),
  page: z.enum(['events', 'membership', 'about-us', 'partners', 'contact']),
  imageUrl: z.string().url('Please provide a valid URL'),
  altText: z.string().min(1, 'Alt text is required'),
  isActive: z.boolean().default(true),
  createdAt: z.date().default(new Date()),
  updatedAt: z.date().default(new Date()),
});

export type HeroImage = z.infer<typeof HeroImageSchema>;

export const CreateHeroImageSchema = HeroImageSchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateHeroImageSchema = CreateHeroImageSchema.partial();
