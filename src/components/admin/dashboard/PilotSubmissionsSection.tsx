'use client'

import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, Mail, Building2, CalendarDays } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { getPilotSubmissionsAction } from '@/app/(admin)/admin/pilot-submissions/actions'
import { PILOT_INDUSTRIES, PILOT_SERVICES } from '@/lib/pilot-form-constants'

type SerializedPilotSubmission = {
  _id: string
  services: string[]
  challenge?: string
  companySize: string
  industry: string
  source?: string
  fullName: string
  email: string
  companyName: string
  role?: string
  createdAt: string
}

const SERVICE_LABELS: Record<string, string> = Object.fromEntries(
  PILOT_SERVICES.map((service) => [service.id, service.label]),
)

export function PilotSubmissionsSection() {
  const [query, setQuery] = useState('')
  const [serviceFilter, setServiceFilter] = useState('all')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<SerializedPilotSubmission | null>(
    null,
  )
  const pageSize = 8

  const submissionsQuery = useQuery({
    queryKey: ['admin-pilot-submissions'],
    queryFn: () => getPilotSubmissionsAction(),
  })

  const submissions = submissionsQuery.data?.results ?? []

  const industries = PILOT_INDUSTRIES

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return submissions.filter((item) => {
      const matchesQuery =
        !q ||
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q)
      const matchesService =
        serviceFilter === 'all' || item.services.includes(serviceFilter)
      const matchesIndustry =
        industryFilter === 'all' || item.industry === industryFilter
      return matchesQuery && matchesService && matchesIndustry
    })
  }, [query, submissions, serviceFilter, industryFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => {
    setPage(1)
  }, [query])

  const handlePageChange = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), totalPages)
    setPage(clamped)
  }

  const handleFilterChange = (type: 'service' | 'industry', value: string) => {
    if (type === 'service') setServiceFilter(value)
    if (type === 'industry') setIndustryFilter(value)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-brand-primary-900">Pilot Leads</h2>
        <p className="text-sm text-brand-primary-900/60">
          View and review pilot submissions coming from the public form.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-brand-primary-500/[0.02] border border-brand-primary-500/10 p-4 rounded-2xl">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary-900/40" />
          <Input
            placeholder="Search by name, email, company..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors h-11"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Select
            value={serviceFilter}
            onValueChange={(value) => handleFilterChange('service', value)}
          >
            <SelectTrigger className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 w-[180px]">
              <SelectValue placeholder="Service" />
            </SelectTrigger>
            <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
              <SelectItem value="all" className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">All Services</SelectItem>
              {Object.entries(SERVICE_LABELS).map(([key, label]) => (
                <SelectItem key={key} value={key} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={industryFilter}
            onValueChange={(value) => handleFilterChange('industry', value)}
          >
            <SelectTrigger className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 w-[180px]">
              <SelectValue placeholder="Industry" />
            </SelectTrigger>
            <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
              <SelectItem value="all" className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">All Industries</SelectItem>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry} className="focus:bg-brand-primary-500/10 focus:text-brand-primary-500">
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {submissionsQuery.isLoading && submissions.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/5 backdrop-blur-md p-12 text-center text-brand-primary-900/40">
          No pilot submissions yet.
        </div>
      ) : (
        <div className="grid gap-4">
          {paged.map((submission) => (
            <div
              key={submission._id}
              className="w-full border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.03] p-5 hover:border-brand-primary-500/30 hover:bg-brand-primary-500/5 transition-all text-left"
              role="button"
              tabIndex={0}
              onClick={() => setSelected(submission)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setSelected(submission)
                }
              }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-brand-primary-900 text-base font-semibold truncate leading-none">
                      {submission.fullName}
                    </h3>
                    <span className="text-[11px] text-brand-primary-900/40 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {submission.companyName}
                    </span>
                    <span className="text-[11px] text-brand-primary-900/40 flex items-center gap-1">
                      <CalendarDays className="w-3.5 h-3.5" />
                      {new Date(submission.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-[11px] text-brand-primary-900/60 mt-1">
                    {submission.companySize} employees · {submission.industry}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {submission.services.map((service) => (
                    <span
                      key={service}
                      className="px-2 py-1 rounded-full text-[10px] font-semibold bg-brand-primary-500/10 text-brand-primary-600 border border-brand-primary-500/20"
                    >
                      {SERVICE_LABELS[service] ?? service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-brand-primary-900/40">
            Page {page} of {totalPages} · {filtered.length} total
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="text-brand-primary-900/40 hover:text-brand-primary-900"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1}
            >
              Previous
            </Button>
            <Button
              variant="ghost"
              className="text-brand-primary-900/40 hover:text-brand-primary-900"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}

      <Dialog open={Boolean(selected)} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl bg-white border-brand-primary-500/10 text-brand-primary-900 p-0 overflow-hidden shadow-2xl">
          {selected ? (
            <>
              <div className="px-6 py-5 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
                <DialogHeader className="space-y-2">
                  <DialogTitle className="text-brand-primary-900 text-xl font-bold">
                    {selected.fullName}
                  </DialogTitle>
                  <DialogDescription className="text-brand-primary-900/40">
                    Submitted {new Date(selected.createdAt).toLocaleString()}
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="px-6 py-5 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-brand-primary-500/10 bg-brand-primary-500/[0.02] p-4">
                    <div className="text-[10px] uppercase tracking-widest text-brand-primary-900/40 font-semibold mb-1">
                      Company
                    </div>
                    <div className="text-brand-primary-900 font-semibold">
                      {selected.companyName}
                    </div>
                    <div className="text-brand-primary-900/40 text-xs">
                      {selected.companySize} employees · {selected.industry}
                    </div>
                  </div>
                  <div className="rounded-xl border border-brand-primary-500/10 bg-brand-primary-500/[0.02] p-4">
                    <div className="text-[10px] uppercase tracking-widest text-brand-primary-900/40 font-semibold mb-1">
                      Contact
                    </div>
                    <div className="text-brand-primary-900 break-all">{selected.email}</div>
                    {selected.role ? (
                      <div className="text-brand-primary-900/40 text-xs mt-1">
                        {selected.role}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-primary-900/40 font-semibold mb-2">
                    Services
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.services.map((service) => (
                      <span
                        key={service}
                        className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-brand-primary-500/10 text-brand-primary-600 border border-brand-primary-500/20"
                      >
                        {SERVICE_LABELS[service] ?? service}
                      </span>
                    ))}
                  </div>
                </div>

                {selected.challenge ? (
                  <div className="rounded-xl border border-brand-primary-500/10 bg-brand-primary-500/[0.02] p-4">
                    <div className="text-[10px] uppercase tracking-widest text-brand-primary-900/40 font-semibold mb-2">
                      Challenge
                    </div>
                    <div className="text-brand-primary-900/60 text-sm leading-relaxed">
                      {selected.challenge}
                    </div>
                  </div>
                ) : null}

                {selected.source ? (
                  <div className="text-xs text-brand-primary-900/40">
                    Source:{' '}
                    <span className="text-brand-primary-900/60">
                      {selected.source}
                    </span>
                  </div>
                ) : null}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
