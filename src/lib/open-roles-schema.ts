import { z } from 'zod'
import {
  ROLE_APPLICATION_STATUSES,
  ROLE_DEPARTMENTS,
  ROLE_EMPLOYMENT_TYPES,
  ROLE_STATUSES,
} from './open-roles-constants'

export const OpenRoleFormSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  department: z.enum(ROLE_DEPARTMENTS),
  location: z.string().trim().min(1, 'Location is required'),
  employmentType: z.enum(ROLE_EMPLOYMENT_TYPES),
  summary: z.string().trim().min(1, 'Summary is required'),
  overview: z.string().trim().min(1, 'Overview is required'),
  responsibilities: z.string().trim().min(1, 'Responsibilities are required'),
  requirements: z.string().trim().min(1, 'Requirements are required'),
  status: z.enum(ROLE_STATUSES),
  featured: z.boolean(),
})

export const RoleApplicationFormSchema = z.object({
  roleId: z.string().trim().min(1, 'Role is required'),
  fullName: z.string().trim().min(1, 'Full name is required'),
  email: z.string().trim().email('Valid email is required'),
  phone: z.string().trim().min(1, 'Phone number is required'),
  location: z.string().trim().min(1, 'Location is required'),
  yearsExperience: z.string().trim().min(1, 'Experience is required'),
  noticePeriod: z.string().trim().optional().default(''),
  linkedinUrl: z
    .string()
    .trim()
    .refine((value) => value === '' || /^https?:\/\/\S+$/i.test(value), 'LinkedIn URL must be valid'),
  portfolioUrl: z
    .string()
    .trim()
    .refine((value) => value === '' || /^https?:\/\/\S+$/i.test(value), 'Portfolio URL must be valid'),
  coverLetter: z.string().trim().optional().default(''),
  resumeUrl: z
    .string()
    .trim()
    .min(1, 'Resume is required')
    .refine((value) => /^https?:\/\/\S+$/i.test(value), 'Resume URL must be valid'),
})

export const RoleApplicationStatusUpdateSchema = z.object({
  status: z.enum(ROLE_APPLICATION_STATUSES),
  notes: z.string().trim().optional().default(''),
})

export type OpenRoleFormValues = z.infer<typeof OpenRoleFormSchema>
export type RoleApplicationFormValues = z.infer<typeof RoleApplicationFormSchema>
