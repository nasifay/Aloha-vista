import { z } from 'zod'

const CTASchema = z.object({
    text: z.string().optional().default(''),
    url: z.string().optional().default(''),
})

const CardSchema = z.object({
    title: z.string().optional().default(''),
    description: z.string().optional().default(''),
    icon: z.string().optional().default(''),
    imageUrl: z.string().optional().default(''),
    link: z.string().optional().default(''),
    tag: z.string().optional().default(''),
    benefits: z.array(z.string()).optional().default([]),
})

export const SectionContentSchema = z.object({
    // Common fields
    title: z.string().optional().default(''),
    subtitle: z.string().optional().default(''),
    description: z.string().optional().default(''),
    badge: z.string().optional().default(''),
    body: z.string().optional().default(''),
    imageUrl: z.string().optional().default(''),
    imageAlt: z.string().optional().default(''),
    videoUrl: z.string().optional().default(''),

    // CTA fields
    primaryCTA: CTASchema.optional(),
    secondaryCTA: CTASchema.optional(),

    // Cards / list items
    cards: z.array(CardSchema).optional().default([]),

    // Stats
    stats: z
        .array(
            z.object({
                value: z.string().optional().default(''),
                label: z.string().optional().default(''),
            }),
        )
        .optional()
        .default([]),

    // Steps
    steps: z
        .array(
            z.object({
                year: z.string().optional().default(''),
                title: z.string().optional().default(''),
                description: z.string().optional().default(''),
                icon: z.string().optional().default(''),
            }),
        )
        .optional()
        .default([]),

    // Contact info
    contactItems: z
        .array(
            z.object({
                type: z.string().optional().default(''),
                label: z.string().optional().default(''),
                value: z.string().optional().default(''),
                latitude: z.number().optional(),
                longitude: z.number().optional(),
            }),
        )
        .optional()
        .default([]),

    // Array of string tags/bullets
    tags: z.array(z.string()).optional().default([]),

    // Tiers (membership)
    tiers: z
        .array(
            z.object({
                name: z.string().optional().default(''),
                price: z.string().optional().default(''),
                period: z.string().optional().default(''),
                features: z.array(z.string()).optional().default([]),
                highlighted: z.boolean().optional().default(false),
            }),
        )
        .optional()
        .default([]),
})

export type SectionContent = z.infer<typeof SectionContentSchema>
export type CardContent = z.infer<typeof CardSchema>
