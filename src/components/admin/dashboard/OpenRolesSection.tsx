'use client'

import { useMemo, useState, useTransition } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle,
  Briefcase,
  Edit,
  Eye,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  createOpenRoleAction,
  deleteOpenRoleAction,
  getOpenRolesAction,
  getRoleApplicationsAction,
  updateOpenRoleAction,
  updateOpenRoleStatusAction,
  updateRoleApplicationStatusAction,
} from '@/app/(admin)/admin/open-roles/actions'
import {
  ROLE_APPLICATION_STATUSES,
  ROLE_EMPLOYMENT_TYPES,
  ROLE_STATUSES,
  type RoleApplicationStatus,
  type RoleStatus,
} from '@/lib/open-roles-constants'
import {
  OpenRoleFormSchema,
  type OpenRoleFormValues,
} from '@/lib/open-roles-schema'

type AdminRole = {
  _id: string
  title: string
  slug: string
  department: string
  location: string
  employmentType: string
  summary: string
  overview: string
  responsibilities: string[]
  requirements: string[]
  status: RoleStatus
  featured: boolean
  publishedAt: string | null
}

type AdminApplication = {
  _id: string
  roleId: string
  fullName: string
  email: string
  phone: string
  location: string
  yearsExperience: string
  noticePeriod: string
  linkedinUrl: string
  portfolioUrl: string
  coverLetter: string
  resumeUrl: string
  status: RoleApplicationStatus
  notes: string
}

const defaultForm: OpenRoleFormValues = {
  title: '',
  department: 'Engineering',
  location: '',
  employmentType: ROLE_EMPLOYMENT_TYPES[0],
  summary: '',
  overview: '',
  responsibilities: '',
  requirements: '',
  status: 'draft',
  featured: false,
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-red-400 mt-1">{message}</p>
}

function RoleForm({
  role,
  onDone,
  onCancel,
}: {
  role: AdminRole | null
  onDone: () => void
  onCancel: () => void
}) {
  const [isPending, startTransition] = useTransition()
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OpenRoleFormValues>({
    resolver: zodResolver(OpenRoleFormSchema),
    defaultValues: role
      ? {
        title: role.title,
        department: role.department as OpenRoleFormValues['department'],
        location: role.location,
        employmentType: role.employmentType as OpenRoleFormValues['employmentType'],
        summary: role.summary,
        overview: role.overview,
        responsibilities: role.responsibilities.join('\n'),
        requirements: role.requirements.join('\n'),
        status: role.status,
        featured: role.featured,
      }
      : defaultForm,
  })

  const featured = watch('featured')

  const onSubmit = (data: OpenRoleFormValues) => {
    startTransition(async () => {
      const form = new FormData()
      form.append('title', data.title)
      form.append('department', data.department)
      form.append('location', data.location)
      form.append('employmentType', data.employmentType)
      form.append('summary', data.summary)
      form.append('overview', data.overview)
      form.append('responsibilities', data.responsibilities)
      form.append('requirements', data.requirements)
      form.append('status', data.status)
      form.append('featured', String(data.featured))

      if (role) await updateOpenRoleAction(role._id, form)
      else await createOpenRoleAction(form)

      onDone()
    })
  }

  return (
    <div className="bg-white border border-brand-primary-500/10 rounded-2xl overflow-hidden shadow-xl">
      <div className="flex items-center justify-between p-6 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
        <div>
          <h2 className="text-xl font-bold text-brand-primary-900 flex items-center gap-2">
            {role ? <Edit className="w-5 h-5 text-brand-primary-500" /> : <Plus className="w-5 h-5 text-brand-primary-500" />}
            {role ? 'Edit Open Role' : 'New Open Role'}
          </h2>
          <p className="text-xs text-brand-primary-900/40 mt-1">
            {role ? 'Update this listing and publish changes to careers.' : 'Create a new role listing for the careers page.'}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={onCancel} className="text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 h-8 w-8 p-0">
          <X className="w-4 h-4" />
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 sm:p-6 space-y-8 sm:space-y-10 max-w-5xl mx-auto">
        <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-2.5">
              <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider">Title</label>
              <Input {...register('title')} placeholder="e.g. Senior Cloud Engineer" className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 sm:h-12 sm:text-lg font-semibold placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 focus:ring-brand-primary-500/20 transition-all" />
              <FieldError message={errors.title?.message} />
            </div>
            <div className="space-y-2.5">
              <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider">Location</label>
              <Input {...register('location')} placeholder="Remote / Dubai / Hybrid" className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 sm:h-12 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 focus:ring-brand-primary-500/20 transition-all" />
              <FieldError message={errors.location?.message} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="space-y-2.5">
              <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider">Employment Type</label>
              <Controller control={control} name="employmentType" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 focus:border-brand-primary-500/50"><SelectValue placeholder="Employment type" /></SelectTrigger>
                  <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
                    {ROLE_EMPLOYMENT_TYPES.map((d) => <SelectItem key={d} value={d} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              )} />
            </div>
            <div className="space-y-2.5">
              <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider">Status</label>
              <Controller control={control} name="status" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 focus:border-brand-primary-500/50"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
                    {ROLE_STATUSES.map((d) => <SelectItem key={d} value={d} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              )} />
            </div>
          </div>

          <button type="button" onClick={() => setValue('featured', !featured)} className="text-xs text-brand-primary-900/40 hover:text-brand-primary-900 transition-colors">
            Featured on careers page: {featured ? 'Yes' : 'No'}
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider px-1">Summary</label>
          <textarea {...register('summary')} placeholder="A short summary for the role card." className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-2xl p-4 text-base text-brand-primary-900 placeholder:text-brand-primary-900/40 resize-none min-h-[120px] focus:outline-none focus:border-brand-primary-500/50 focus:ring-1 focus:ring-brand-primary-500/20 transition-all leading-relaxed" />
          <FieldError message={errors.summary?.message} />
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider px-1">Overview</label>
          <textarea {...register('overview')} placeholder="Write role overview and context." className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-2xl p-4 text-base text-brand-primary-900 placeholder:text-brand-primary-900/40 resize-none min-h-[150px] focus:outline-none focus:border-brand-primary-500/50 focus:ring-1 focus:ring-brand-primary-500/20 transition-all leading-relaxed" />
          <FieldError message={errors.overview?.message} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider px-1">Responsibilities (one per line)</label>
            <textarea {...register('responsibilities')} placeholder="Design cloud architecture&#10;Review PRs&#10;Mentor team members" className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-2xl p-4 text-sm text-brand-primary-900 placeholder:text-brand-primary-900/40 resize-none min-h-[170px] focus:outline-none focus:border-brand-primary-500/50 focus:ring-1 focus:ring-brand-primary-500/20 transition-all leading-relaxed" />
          </div>
          <div className="space-y-3">
            <label className="block text-xs font-medium text-brand-primary-900/40 uppercase tracking-wider px-1">Requirements (one per line)</label>
            <textarea {...register('requirements')} placeholder="5+ years backend experience&#10;Production AWS/GCP exposure" className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-2xl p-4 text-sm text-brand-primary-900 placeholder:text-brand-primary-900/40 resize-none min-h-[170px] focus:outline-none focus:border-brand-primary-500/50 focus:ring-1 focus:ring-brand-primary-500/20 transition-all leading-relaxed" />
          </div>
        </div>
        <FieldError message={errors.responsibilities?.message ?? errors.requirements?.message} />

        <div className="pt-8 border-t border-brand-primary-500/10 flex flex-col sm:flex-row items-center justify-end gap-4">
          <Button type="button" variant="ghost" onClick={onCancel} className="w-full sm:w-auto text-brand-primary-900/40 hover:text-brand-primary-900 h-12 px-10 hover:bg-brand-primary-500/5 text-base">
            Cancel
          </Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-[0_4px_20px_-4px_rgba(30,102,247,0.4)] h-12 px-12 font-bold transition-all active:scale-[0.98] text-base">
            {isPending ? 'Saving...' : role ? 'Update Role' : 'Create Role'}
          </Button>
        </div>
      </form>
    </div>
  )
}

function RoleCard({
  role,
  applicantsCount,
  onEdit,
  onDelete,
  onUpdateStatus,
  onViewApplicants,
}: {
  role: AdminRole
  applicantsCount: number
  onEdit: () => void
  onDelete: () => void
  onUpdateStatus: (status: RoleStatus) => void
  onViewApplicants: () => void
}) {
  return (
    <div className="w-full border border-brand-primary-500/10 rounded-xl bg-brand-primary-500/[0.03] p-4 hover:border-brand-primary-500/30 transition-colors overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 min-w-0">
            <h3 className="text-brand-primary-900 text-sm font-semibold truncate flex-1 min-w-0">{role.title}</h3>
            {role.featured ? <Badge variant="secondary" className="bg-brand-primary-500/20 text-brand-primary-500 text-[10px] h-5 shrink-0">Featured</Badge> : null}
          </div>
          <p className="text-xs text-brand-primary-900/40">{role.location} • {role.employmentType}</p>
          {role.summary ? <p className="text-xs text-brand-primary-900/60 mt-2 line-clamp-2">{role.summary}</p> : null}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="secondary" className="text-[10px] h-8 px-2 shrink-0">{role.status}</Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewApplicants}
            className="h-8 w-8 p-0 border border-brand-primary-500/10 bg-brand-primary-500/5 text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:border-brand-primary-500/30 hover:text-brand-primary-600"
            title={`See Applicants (${applicantsCount})`}
            aria-label={`See Applicants (${applicantsCount})`}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            className="h-8 w-8 p-0 border border-brand-primary-500/10 bg-brand-primary-500/5 text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:border-brand-primary-500/20 hover:text-brand-primary-500"
            title="Edit Role"
            aria-label="Edit Role"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Select value={role.status} onValueChange={(v) => onUpdateStatus(v as RoleStatus)}>
            <SelectTrigger className="w-28 h-8 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
              {ROLE_STATUSES.map((s) => <SelectItem key={s} value={s} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 border border-red-500/30 bg-red-500/5 text-red-600 hover:text-white hover:bg-red-500/90 hover:border-red-400/60"
            onClick={onDelete}
            title="Delete Role"
            aria-label="Delete Role"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-brand-primary-500/10 bg-brand-primary-500/5 p-2.5">
      <p className="text-[10px] uppercase tracking-wider text-brand-primary-900/40">{label}</p>
      <p className="text-xs text-brand-primary-900 mt-1 break-words">{value}</p>
    </div>
  )
}

export function OpenRolesSection() {
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState<'view' | 'add' | 'applications'>('view')
  const [editingRole, setEditingRole] = useState<AdminRole | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedRoleForApplicants, setSelectedRoleForApplicants] = useState<AdminRole | null>(null)
  const [selectedApplication, setSelectedApplication] = useState<AdminApplication | null>(null)
  const [isPending, startTransition] = useTransition()

  const rolesQuery = useQuery({
    queryKey: ['admin-open-roles'],
    queryFn: () => getOpenRolesAction(),
  })

  const applicationsQuery = useQuery({
    queryKey: ['admin-role-applications', selectedRoleForApplicants?._id],
    queryFn: () => getRoleApplicationsAction({ roleId: selectedRoleForApplicants?._id, limit: 200 }),
    enabled: activeTab === 'applications' && !!selectedRoleForApplicants,
  })

  const allApplicationsQuery = useQuery({
    queryKey: ['admin-role-applications-all'],
    queryFn: () => getRoleApplicationsAction({ limit: 500 }),
  })

  const roles = (rolesQuery.data?.results ?? []) as AdminRole[]
  const applications = (applicationsQuery.data?.results ?? []) as AdminApplication[]
  const allApplications = (allApplicationsQuery.data?.results ?? []) as AdminApplication[]

  const applicantsByRole = useMemo(() => {
    const map = new Map<string, number>()
    allApplications.forEach((a) => map.set(a.roleId, (map.get(a.roleId) ?? 0) + 1))
    return map
  }, [allApplications])

  const filteredRoles = roles.filter((role) => {
    const bySearch = search === '' || role.title.toLowerCase().includes(search.toLowerCase()) || role.location.toLowerCase().includes(search.toLowerCase())
    const byStatus = statusFilter === 'all' || role.status === statusFilter
    return bySearch && byStatus
  })

  const refreshRoles = () => queryClient.invalidateQueries({ queryKey: ['admin-open-roles'] })
  const refreshApplications = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-role-applications', selectedRoleForApplicants?._id] })
    queryClient.invalidateQueries({ queryKey: ['admin-role-applications-all'] })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-brand-primary-900">Open Roles</h2>
        <p className="text-sm text-brand-primary-900/60">Manage job listings and review applicants.</p>
      </div>

      <Tabs value={activeTab} className="w-full">
        <TabsContent value="view" className="space-y-6 border-none p-0 outline-none">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-brand-primary-500/[0.02] border border-brand-primary-500/10 p-4 rounded-xl">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary-900/40" />
                <Input value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors" placeholder="Search by title or location..." />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[140px] bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 focus:ring-brand-primary-500/20">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
                  <SelectItem value="all" className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">All Status</SelectItem>
                  {ROLE_STATUSES.map((s) => <SelectItem key={s} value={s} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => { setEditingRole(null); setActiveTab('add') }} className="bg-brand-primary-500 text-white shadow-lg shadow-brand-primary-500/20 font-semibold px-5 hover:bg-brand-primary-400 hover:text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Role
              </Button>
            </div>
          </div>

          {rolesQuery.isLoading && roles.length === 0 ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
            </div>
          ) : rolesQuery.isError ? (
            <div className="rounded-2xl border border-red-500/25 bg-red-500/5 p-8 flex items-center gap-3 text-sm text-red-200">
              <AlertCircle className="w-5 h-5 text-red-400" />
              Failed to load roles. Please retry.
            </div>
          ) : filteredRoles.length === 0 ? (
            <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/5 backdrop-blur-md p-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="h-12 w-12 rounded-xl bg-brand-primary-500/10 border border-brand-primary-500/20 flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-brand-primary-500" />
              </div>
              <div className="space-y-1">
                <p className="text-brand-primary-900 font-semibold">No roles found</p>
                <p className="text-brand-primary-900/40 text-xs">
                  {search || statusFilter !== 'all' ? 'Try adjusting your filters.' : 'Create your first opening to start collecting applicants.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-3">
              {filteredRoles.map((role) => (
                <RoleCard
                  key={role._id}
                  role={role}
                  applicantsCount={applicantsByRole.get(role._id) ?? 0}
                  onEdit={() => { setEditingRole(role); setActiveTab('add') }}
                  onViewApplicants={() => { setSelectedRoleForApplicants(role); setActiveTab('applications') }}
                  onUpdateStatus={(value) => startTransition(async () => { await updateOpenRoleStatusAction(role._id, value); refreshRoles() })}
                  onDelete={() => startTransition(async () => { await deleteOpenRoleAction(role._id); refreshRoles() })}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="add" className="border-none p-0 outline-none">
          <RoleForm
            role={editingRole}
            onCancel={() => setActiveTab('view')}
            onDone={() => {
              setActiveTab('view')
              setEditingRole(null)
              refreshRoles()
            }}
          />
        </TabsContent>

        <TabsContent value="applications" className="border-none p-0 outline-none space-y-4">
          <div className="flex items-center justify-between bg-brand-primary-500/[0.02] border border-brand-primary-500/10 p-4 rounded-xl">
            <p className="text-brand-primary-900 font-semibold">Applicants {selectedRoleForApplicants ? `• ${selectedRoleForApplicants.title}` : ''}</p>
            <Button
              variant="ghost"
              onClick={() => setActiveTab('view')}
              className="border border-brand-primary-500/10 bg-brand-primary-500/5 text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:border-brand-primary-500/20 hover:text-brand-primary-900"
            >
              Back to Main View
            </Button>
          </div>

          {!selectedRoleForApplicants ? (
            <div className="rounded-xl border border-brand-primary-500/10 bg-brand-primary-500/5 p-8 text-sm text-brand-primary-900/40">
              Select a role card and click <span className="text-brand-primary-900">Applicants</span> to view its applicants.
            </div>
          ) : applicationsQuery.isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
            </div>
          ) : applicationsQuery.isError ? (
            <div className="rounded-2xl border border-red-500/25 bg-red-500/5 p-8 flex items-center gap-3 text-sm text-red-200">
              <AlertCircle className="w-5 h-5 text-red-400" />
              Failed to load applicants for this role.
            </div>
          ) : applications.length === 0 ? (
            <div className="rounded-xl border border-brand-primary-500/10 bg-brand-primary-500/5 p-8 text-sm text-brand-primary-900/40">
              No applicants yet for this role.
            </div>
          ) : (
            <div className="grid gap-3">
              {applications.map((app) => (
                <div key={app._id} className="w-full border border-brand-primary-500/10 rounded-xl bg-brand-primary-500/[0.03] p-4 hover:border-brand-primary-500/30 transition-colors overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <p className="text-brand-primary-900 font-semibold">{app.fullName}</p>
                      <p className="text-xs text-brand-primary-900/60">{app.email} • {app.phone}</p>
                      <p className="text-xs text-brand-primary-900/40 mt-0.5">{app.location}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 border border-brand-primary-500/10 bg-brand-primary-500/5 text-brand-primary-900/40 hover:bg-brand-primary-500/15 hover:text-brand-primary-900"
                        onClick={() => setSelectedApplication(app)}
                      >
                        Preview
                      </Button>
                      <a
                        href={app.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="h-8 inline-flex items-center rounded-md border border-brand-primary-500/30 bg-brand-primary-500/10 px-3 text-xs text-brand-primary-600 hover:bg-brand-primary-500/20 hover:text-brand-primary-700 transition-colors"
                      >
                        Resume
                      </a>
                      <Select value={app.status} onValueChange={(value) => startTransition(async () => { await updateRoleApplicationStatusAction(app._id, value as RoleApplicationStatus, app.notes); refreshApplications() })}>
                        <SelectTrigger className="w-36 h-8 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900"><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">{ROLE_APPLICATION_STATUSES.map((s) => <SelectItem key={s} value={s} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-900">{s}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {selectedApplication ? (
        <div className="fixed inset-0 z-[210] bg-black/40 backdrop-blur-sm p-4 flex items-center justify-center">
          <div className="w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-xl border border-brand-primary-500/10 bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-brand-primary-900 font-semibold">Applicant Preview</h3>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-brand-primary-500/10 bg-brand-primary-500/5 text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-900 transition-colors"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <InfoRow label="Name" value={selectedApplication.fullName} />
                  <InfoRow label="Email" value={selectedApplication.email} />
                  <InfoRow label="Phone" value={selectedApplication.phone} />
                  <InfoRow label="Location" value={selectedApplication.location} />
                  <InfoRow label="Experience" value={selectedApplication.yearsExperience} />
                  <InfoRow label="Notice Period" value={selectedApplication.noticePeriod || 'N/A'} />
                </div>

                {selectedApplication.coverLetter ? (
                  <div>
                    <p className="text-xs text-brand-primary-900/40 mb-2">Cover Letter</p>
                    <div className="rounded-md border border-brand-primary-500/10 bg-brand-primary-500/[0.02] p-3 text-sm text-brand-primary-900/60 whitespace-pre-wrap max-h-44 overflow-y-auto">
                      {selectedApplication.coverLetter}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="space-y-3">
                <div className="rounded-md border border-brand-primary-500/10 bg-brand-primary-500/5 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-brand-primary-900/40 mb-2">Links</p>
                  <div className="flex flex-col gap-2 text-xs">
                    {selectedApplication.linkedinUrl ? <a href={selectedApplication.linkedinUrl} target="_blank" rel="noreferrer" className="text-brand-primary-600 hover:text-brand-primary-700">LinkedIn</a> : null}
                    {selectedApplication.portfolioUrl ? <a href={selectedApplication.portfolioUrl} target="_blank" rel="noreferrer" className="text-brand-primary-600 hover:text-brand-primary-700">Portfolio</a> : null}
                    <a href={selectedApplication.resumeUrl} target="_blank" rel="noreferrer" className="text-brand-primary-600 hover:text-brand-primary-700">Resume</a>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-brand-primary-900/40 mb-2">Internal Notes</p>
                  <div className="w-full min-h-28 bg-brand-primary-500/[0.03] border border-brand-primary-500/10 rounded-md p-3 text-sm text-brand-primary-900/60 whitespace-pre-wrap">
                    {selectedApplication.notes?.trim() ? selectedApplication.notes : 'No internal notes.'}
                  </div>
                </div>
                <div className="rounded-md border border-brand-primary-500/10 bg-brand-primary-500/5 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-brand-primary-900/40">Current Status</p>
                  <p className="text-xs text-brand-primary-900 mt-1">{selectedApplication.status}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
