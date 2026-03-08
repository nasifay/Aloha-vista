export const ROLE_DEPARTMENTS = [
  'Operations',
  'Support',
  'Engineering',
  'AI & Automation',
  'Client Success',
] as const

export const ROLE_EMPLOYMENT_TYPES = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
] as const

export const ROLE_STATUSES = ['draft', 'published', 'closed'] as const

export const ROLE_APPLICATION_STATUSES = [
  'new',
  'reviewing',
  'shortlisted',
  'rejected',
  'hired',
] as const

export type RoleDepartment = (typeof ROLE_DEPARTMENTS)[number]
export type RoleEmploymentType = (typeof ROLE_EMPLOYMENT_TYPES)[number]
export type RoleStatus = (typeof ROLE_STATUSES)[number]
export type RoleApplicationStatus = (typeof ROLE_APPLICATION_STATUSES)[number]
