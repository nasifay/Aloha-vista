import { z } from 'zod'
import {
    MEMBERSHIP_TIERS,
    MEMBERSHIP_STATUSES,
    MEMBERSHIP_INDUSTRIES,
    MEMBERSHIP_BUSINESS_TYPES,
    WORLD_COUNTRIES,
} from './memberships-constants'

export const MembershipFormSchema = z.object({
    // Application ID
    applicationId: z.string().trim().optional().default(''),

    // Initial / Professional Photo
    professionalPhoto: z.string().optional().default(''),

    // Personal / Contact
    companyName: z.string().trim().min(1, 'Company name is required'),
    contactName: z.string().trim().min(1, 'Contact name is required'),
    fullName: z.string().trim().optional().default(''), // New field for clarity
    jobTitle: z.string().trim().optional().default(''),
    email: z.string().trim().email('Valid email is required'),
    phone: z.string().trim().optional().default(''),
    secondaryPhone: z.string().trim().optional().default(''),
    country: z.string().trim().optional().default(''),
    nationality: z.string().trim().optional().default(''),

    // Business Details
    tier: z.enum(MEMBERSHIP_TIERS),
    industry: z.enum(MEMBERSHIP_INDUSTRIES),
    status: z.enum(MEMBERSHIP_STATUSES),
    website: z
        .string()
        .trim()
        .refine(
            (value) => value === '' || /^https?:\/\/\S+$/i.test(value),
            'Must be a valid URL',
        )
        .optional()
        .default(''),
    businessType: z.string().trim().optional().default(''),
    yearsInBusiness: z.string().trim().optional().default(''),
    companySize: z.string().trim().optional().default(''),
    businessRegistrationNumber: z.string().trim().optional().default(''),
    portfolio: z.string().optional().default(''),

    // B2B & Bio
    bio: z.string().trim().optional().default(''),
    interests: z.string().trim().optional().default(''), // legacy field
    interestAreas: z.array(z.string()).optional().default([]), // For the multi-select
    interestAreasOther: z.string().trim().optional().default(''), // New field
    eventPreferences: z.array(z.string()).optional().default([]),
    lookingFor: z.string().trim().optional().default(''),
    keyMarkets: z.string().trim().optional().default(''),
    invitationCode: z.string().trim().optional().default(''),

    // Agreement
    agreementSignature: z.string().trim().optional().default(''),
    agreementDate: z.string().trim().optional().default(''),
    directoryConsent: z.boolean().optional().default(false),
})

export type MembershipFormValues = z.infer<typeof MembershipFormSchema>
export type MembershipBusinessType = (typeof MEMBERSHIP_BUSINESS_TYPES)[number]
