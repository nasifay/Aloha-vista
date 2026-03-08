'use client'

import { useEffect, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
    Users,
    UserCheck,
    Plus,
    Edit,
    Trash2,
    Search,
    X,
    Building2,
    Mail,
    Globe,
    Crown,
    Download,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import {
    createMembershipAction,
    updateMembershipAction,
    deleteMembershipAction,
    getMembershipsAction,
    updateMembershipStatusAction,
} from '@/app/(admin)/admin/memberships/actions'
import {
    MembershipFormSchema,
    type MembershipFormValues,
} from '@/lib/memberships-schema'
import {
    MEMBERSHIP_TIERS,
    MEMBERSHIP_STATUSES,
    MEMBERSHIP_INDUSTRIES,
    WORLD_COUNTRIES,
    type MembershipStatus,
} from '@/lib/memberships-constants'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import ModernSelect from '@/components/ui/ModernSelect'
import { generateApplicationPDF } from '@/utils/generateApplicationPDF'

interface SerializedMembership {
    _id: string
    companyName: string
    contactName: string
    fullName?: string
    jobTitle?: string
    email: string
    phone: string
    secondaryPhone?: string
    country?: string
    nationality?: string
    businessType?: string
    yearsInBusiness?: string
    companySize?: string
    businessRegistrationNumber?: string
    portfolio?: string
    professionalPhoto?: string
    tier: string
    industry: string
    status: string
    website: string
    bio: string
    interests?: string
    interestAreas?: string[]
    interestAreasOther?: string
    eventPreferences?: string[]
    lookingFor?: string
    keyMarkets?: string
    invitationCode?: string
    directoryConsent?: boolean
    createdAt: string
    updatedAt: string
}

const defaultFormData: MembershipFormValues = {
    applicationId: '',
    companyName: '',
    contactName: '',
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    secondaryPhone: '',
    country: '',
    nationality: '',
    businessType: '',
    yearsInBusiness: '',
    companySize: '',
    businessRegistrationNumber: '',
    portfolio: '',
    professionalPhoto: '',
    tier: 'Starter',
    industry: 'Technology',
    status: 'pending',
    website: '',
    bio: '',
    interests: '',
    interestAreas: [],
    interestAreasOther: '',
    eventPreferences: [],
    lookingFor: '',
    keyMarkets: '',
    invitationCode: '',
    directoryConsent: false,
    agreementSignature: '',
    agreementDate: new Date().toISOString(),
}

const STATUS_COLORS: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    active: 'bg-green-500/10 text-green-400 border-green-500/20',
    suspended: 'bg-red-500/10 text-red-400 border-red-500/20',
    expired: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
}

const TIER_COLORS: Record<string, string> = {
    Starter: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
    Professional: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Enterprise: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    VIP: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

function FieldError({ message }: { message?: string }) {
    if (!message) return null
    return (
        <p className="text-xs text-red-400 font-medium mt-1 px-1">{message}</p>
    )
}

function MemberForm({
    member,
    onClose,
    onSuccess,
}: {
    member?: SerializedMembership | null
    onClose: () => void
    onSuccess: () => void
}) {
    const [isPending, startTransition] = useTransition()
    const {
        register,
        handleSubmit,
        setError,
        reset,
        watch,
        setValue,
        formState: { errors },
    } = useForm<MembershipFormValues>({
        resolver: zodResolver(MembershipFormSchema) as any,
        defaultValues: member
            ? {
                companyName: member.companyName,
                contactName: member.contactName,
                fullName: member.fullName ?? '',
                jobTitle: member.jobTitle ?? '',
                email: member.email,
                phone: member.phone,
                secondaryPhone: member.secondaryPhone ?? '',
                country: member.country ?? '',
                nationality: member.nationality ?? '',
                businessType: member.businessType ?? '',
                yearsInBusiness: member.yearsInBusiness ?? '',
                companySize: member.companySize ?? '',
                businessRegistrationNumber: member.businessRegistrationNumber ?? '',
                portfolio: member.portfolio ?? '',
                professionalPhoto: member.professionalPhoto ?? '',
                tier: member.tier as MembershipFormValues['tier'],
                industry: member.industry as MembershipFormValues['industry'],
                status: member.status as MembershipFormValues['status'],
                website: member.website,
                bio: member.bio,
                interests: member.interests ?? '',
                interestAreas: member.interestAreas ?? [],
                interestAreasOther: member.interestAreasOther ?? '',
                eventPreferences: member.eventPreferences ?? [],
                lookingFor: member.lookingFor ?? '',
                keyMarkets: member.keyMarkets ?? '',
                invitationCode: member.invitationCode ?? '',
                directoryConsent: member.directoryConsent ?? false,
                agreementSignature: '',
                agreementDate: new Date().toISOString(),
            }
            : defaultFormData,
    })

    useEffect(() => {
        reset(
            member
                ? {
                    companyName: member.companyName,
                    contactName: member.contactName,
                    fullName: member.fullName ?? '',
                    jobTitle: member.jobTitle ?? '',
                    email: member.email,
                    phone: member.phone,
                    secondaryPhone: member.secondaryPhone ?? '',
                    country: member.country ?? '',
                    nationality: member.nationality ?? '',
                    businessType: member.businessType ?? '',
                    yearsInBusiness: member.yearsInBusiness ?? '',
                    companySize: member.companySize ?? '',
                    businessRegistrationNumber: member.businessRegistrationNumber ?? '',
                    portfolio: member.portfolio ?? '',
                    professionalPhoto: member.professionalPhoto ?? '',
                    tier: member.tier as MembershipFormValues['tier'],
                    industry: member.industry as MembershipFormValues['industry'],
                    status: member.status as MembershipFormValues['status'],
                    website: member.website,
                    bio: member.bio,
                    interests: member.interests ?? '',
                    interestAreas: member.interestAreas ?? [],
                    interestAreasOther: member.interestAreasOther ?? '',
                    eventPreferences: member.eventPreferences ?? [],
                    lookingFor: member.lookingFor ?? '',
                    keyMarkets: member.keyMarkets ?? '',
                    invitationCode: member.invitationCode ?? '',
                    directoryConsent: member.directoryConsent ?? false,
                    agreementSignature: '',
                    agreementDate: new Date().toISOString(),
                }
                : defaultFormData,
        )
    }, [member, reset])

    const onSubmit = async (data: MembershipFormValues) => {
        startTransition(async () => {
            const form = new FormData()
            Object.entries(data).forEach(([key, value]) => {
                if (Array.isArray(value)) {
                    value.forEach(v => form.append(key, v))
                } else {
                    form.append(key, String(value))
                }
            })

            try {
                const result = member
                    ? await updateMembershipAction(member._id, form)
                    : await createMembershipAction(form)

                if (!result?.success) {
                    const errs = result?.errors as
                        | {
                            fieldErrors?: Record<string, string[]>
                            formErrors?: string[]
                        }
                        | undefined
                    const fieldErrors = errs?.fieldErrors ?? {}
                    Object.entries(fieldErrors).forEach(([key, messages]) => {
                        if (Array.isArray(messages) && messages[0]) {
                            setError(key as keyof MembershipFormValues, {
                                message: messages[0],
                            })
                        }
                    })
                    if (errs?.formErrors && errs.formErrors[0]) {
                        setError('root', { message: errs.formErrors[0] })
                    }
                    return
                }

                onSuccess()
                onClose()
            } catch (error) {
                console.error('Error saving membership:', error)
                setError('root', { message: 'Failed to save membership.' })
            }
        })
    }

    return (
        <div className="bg-white border border-brand-primary-500/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
                <div>
                    <h2 className="text-xl font-bold text-brand-primary-900 flex items-center gap-2">
                        {member ? (
                            <Edit className="w-5 h-5 text-brand-primary-400" />
                        ) : (
                            <Plus className="w-5 h-5 text-brand-primary-400" />
                        )}
                        {member ? 'Edit Investor' : 'New Investor'}
                    </h2>
                    <p className="text-xs text-brand-primary-900/40 mt-1">
                        {member
                            ? 'Update the member details.'
                            : 'Register a new member to the network.'}
                    </p>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 h-8 w-8 p-0"
                >
                    <X className="w-4 h-4" />
                </Button>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-4 sm:p-6 space-y-8 max-w-5xl mx-auto overflow-y-auto max-h-[80vh]"
            >
                {/* Personal & Professional */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-sm">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider flex items-center gap-2">
                        <Users className="w-4 h-4" /> Personal & Professional
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Full Name</label>
                            <Input {...register('fullName')} placeholder="e.g. John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Job Title</label>
                            <Input {...register('jobTitle')} placeholder="e.g. CEO" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <ModernSelect
                                label="Country"
                                name="country"
                                options={WORLD_COUNTRIES}
                                value={watch('country') || ''}
                                onChange={(value) => setValue('country', value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Nationality</label>
                            <Input {...register('nationality')} placeholder="e.g. American" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Professional Photo URL</label>
                        <Input {...register('professionalPhoto')} placeholder="https://..." />
                        {member?.professionalPhoto && (
                            <div className="mt-2 w-16 h-16 rounded-lg border overflow-hidden">
                                <img src={member.professionalPhoto} alt="Photo" className="w-full h-full object-cover" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Company & Business */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-sm">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider flex items-center gap-2">
                        <Building2 className="w-4 h-4" /> Company & Business
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Company Name</label>
                            <Input {...register('companyName')} placeholder="Acme Corp" />
                            <FieldError message={errors.companyName?.message} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Contact Name (Admin/Primary)</label>
                            <Input {...register('contactName')} placeholder="Jane Smith" />
                            <FieldError message={errors.contactName?.message} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Business Type</label>
                            <Input {...register('businessType')} placeholder="e.g. Private" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Years in Business</label>
                            <Input {...register('yearsInBusiness')} placeholder="e.g. 5" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Company Size</label>
                            <Input {...register('companySize')} placeholder="e.g. 10-50" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Business Reg. Number</label>
                            <Input {...register('businessRegistrationNumber')} placeholder="ID-12345" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Portfolio / Profile URL</label>
                            <Input {...register('portfolio')} placeholder="https://..." />
                        </div>
                    </div>
                </div>

                {/* Contact & Status */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-sm">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider flex items-center gap-2">
                        <Mail className="w-4 h-4" /> Contact & Membership
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Email</label>
                            <Input {...register('email')} type="email" placeholder="jane@acme.com" />
                            <FieldError message={errors.email?.message} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Website</label>
                            <Input {...register('website')} placeholder="https://..." />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Phone (Primary)</label>
                            <Input {...register('phone')} placeholder="+1..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Phone (WhatsApp/Secondary)</label>
                            <Input {...register('secondaryPhone')} placeholder="+1..." />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Tier</label>
                            <select
                                {...register('tier')}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 h-11 rounded-lg px-3 text-sm"
                            >
                                {MEMBERSHIP_TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Industry</label>
                            <select
                                {...register('industry')}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 h-11 rounded-lg px-3 text-sm"
                            >
                                {MEMBERSHIP_INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Status</label>
                            <select
                                {...register('status')}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 h-11 rounded-lg px-3 text-sm"
                            >
                                {MEMBERSHIP_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Networking & Additional */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-sm">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider flex items-center gap-2">
                        <Globe className="w-4 h-4" /> Networking & Additional
                    </h3>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Member Bio</label>
                        <textarea
                            {...register('bio')}
                            rows={3}
                            className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 rounded-lg p-3 text-sm"
                            placeholder="Brief bio..."
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Looking For</label>
                            <Input {...register('lookingFor')} placeholder="e.g. Investment" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Key Markets</label>
                            <Input {...register('keyMarkets')} placeholder="e.g. GCC, Europe" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider">Invitation Code</label>
                            <Input {...register('invitationCode')} placeholder="CODE-123" />
                        </div>
                        <div className="flex items-center gap-3 pt-6">
                            <input
                                type="checkbox"
                                {...register('directoryConsent')}
                                id="directoryConsent"
                                className="w-4 h-4 rounded border-brand-primary-300"
                            />
                            <label htmlFor="directoryConsent" className="text-xs font-medium text-brand-primary-700">
                                Visible in Member Directory
                            </label>
                        </div>
                    </div>
                </div>

                {errors.root?.message ? (
                    <p className="text-sm text-red-500 bg-red-50 p-3 rounded-lg border border-red-200">
                        {errors.root.message}
                    </p>
                ) : null}

                {/* Submit */}
                <div className="pt-10 border-t border-brand-primary-500/10 flex flex-col sm:flex-row items-center justify-end gap-4">
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={onClose}
                        className="w-full sm:w-auto text-brand-primary-900/40 hover:text-brand-primary-900 h-12 px-10 hover:bg-brand-primary-500/5 cursor-pointer text-base"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full sm:w-auto bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-lg shadow-brand-primary-500/20 h-12 px-12 font-bold transition-all active:scale-[0.98] cursor-pointer text-base"
                    >
                        {isPending
                            ? 'Saving...'
                            : member
                                ? 'Update Investor'
                                : 'Add Investor'}
                    </Button>
                </div>
            </form>
        </div>
    )
}

function MemberCard({
    member,
    onEdit,
    onRefresh,
}: {
    member: SerializedMembership
    onEdit: () => void
    onRefresh: () => void
}) {
    const [isPending, startTransition] = useTransition()
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

    const handleDownloadPDF = () => {
        // Convert member data to format expected by PDF generator
        const formData = {
            fullName: member.fullName || member.contactName,
            jobTitle: member.jobTitle || '',
            companyName: member.companyName,
            country: member.country || '',
            businessEmail: member.email,
            primaryPhone: member.phone,
            secondaryPhone: member.secondaryPhone || '',
            nationality: member.nationality || '',
            industry: member.industry,
            businessType: member.businessType || '',
            yearsInBusiness: member.yearsInBusiness || '',
            companySize: member.companySize || '',
            website: member.website,
            businessRegistrationNumber: member.businessRegistrationNumber || '',
            interestAreas: member.interestAreas || [],
            eventPreferences: member.eventPreferences || [],
            professionalBio: member.bio,
            lookingFor: member.lookingFor || '',
            keyMarkets: member.keyMarkets || '',
        }
        
        generateApplicationPDF(formData, member._id)
    }

    const handleDelete = () => {
        startTransition(async () => {
            await deleteMembershipAction(member._id)
            setIsDeleteDialogOpen(false)
            onRefresh()
        })
    }

    const handleStatusChange = (newStatus: MembershipStatus) => {
        startTransition(async () => {
            await updateMembershipStatusAction(member._id, newStatus)
            onRefresh()
        })
    }

    const statusClass = STATUS_COLORS[member.status] ?? STATUS_COLORS.pending
    const tierClass = TIER_COLORS[member.tier] ?? TIER_COLORS.Starter

    return (
        <div className="w-full border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.03] p-5 hover:border-brand-primary-500/30 hover:bg-brand-primary-500/[0.05] transition-all group overflow-hidden">
            <div className="flex items-start gap-6">
                <div className="relative shrink-0">
                    <div className="w-20 h-20 rounded-xl border border-brand-primary-500/10 overflow-hidden bg-brand-primary-500/5 flex items-center justify-center group-hover:bg-brand-primary-500/10 transition-colors shadow-inner">
                        {member.professionalPhoto ? (
                            <img src={member.professionalPhoto} alt={member.companyName} className="w-full h-full object-cover" />
                        ) : (
                            <Building2 className="w-8 h-8 text-brand-primary-900/20" />
                        )}
                    </div>
                    {member.tier === 'VIP' && (
                        <div className="absolute -bottom-1.5 -right-1.5">
                            <div className="h-6 w-6 rounded-lg flex items-center justify-center border-2 border-brand-primary-500/20 shadow-lg bg-amber-500 text-white">
                                <Crown className="w-3 h-3" />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-1 min-w-0 py-1">
                    <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="min-w-0">
                            <h3 className="text-brand-primary-900 text-lg font-bold truncate leading-none mb-2 group-hover:text-brand-primary-500 transition-colors">
                                {member.companyName}
                            </h3>
                            <div className="flex items-center gap-2 flex-wrap text-xs text-brand-primary-900/40 font-medium">
                                <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${statusClass}`}
                                >
                                    {member.status}
                                </span>
                                <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${tierClass}`}
                                >
                                    {member.tier}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-brand-primary-900/10" />
                                <span>{member.industry}</span>
                                {member.country && (
                                    <>
                                        <span className="w-1 h-1 rounded-full bg-brand-primary-900/10" />
                                        <span>{member.country}</span>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 duration-200">
                            <select
                                value={member.status}
                                onChange={(e) =>
                                    handleStatusChange(e.target.value as MembershipStatus)
                                }
                                disabled={isPending}
                                className="bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-lg px-2 py-1.5 cursor-pointer focus:border-brand-primary-500/50"
                            >
                                {MEMBERSHIP_STATUSES.map((s) => (
                                    <option key={s} value={s} className="bg-white">
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                ))}
                            </select>
                            <button
                                onClick={onEdit}
                                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500 transition-colors cursor-pointer"
                                title="Edit Investor"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleDownloadPDF}
                                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500 transition-colors cursor-pointer"
                                title="Download PDF"
                            >
                                <Download className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setIsDeleteDialogOpen(true)}
                                disabled={isPending}
                                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-red-500/10 hover:text-red-600 transition-colors cursor-pointer"
                                title="Delete Investor"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-brand-primary-900/40">
                        <span className="flex items-center gap-1">
                            <UserCheck className="w-3 h-3" />
                            {member.contactName}
                        </span>
                        <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {member.email}
                        </span>
                        {member.website && (
                            <span className="flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                <a
                                    href={member.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-brand-primary-500 transition-colors"
                                >
                                    Website
                                </a>
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="max-w-md bg-white border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-brand-primary-900 flex items-center gap-2">
                            <Trash2 className="w-5 h-5 text-red-500" />
                            Delete Investor
                        </DialogTitle>
                        <DialogDescription className="text-brand-primary-900/60 pt-2">
                            Are you sure you want to delete{' '}
                            <span className="text-brand-primary-900 font-medium">
                                &quot;{member.companyName}&quot;
                            </span>
                            ? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-6 flex gap-3">
                        <DialogClose asChild>
                            <Button
                                variant="ghost"
                                className="text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 cursor-pointer"
                            >
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button
                            onClick={handleDelete}
                            disabled={isPending}
                            className="bg-red-500 hover:bg-red-600 text-white px-6 font-semibold shadow-lg shadow-red-500/20 cursor-pointer"
                        >
                            {isPending ? 'Deleting...' : 'Delete Permanently'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export function MembershipsSection() {
    const queryClient = useQueryClient()
    const [activeTab, setActiveTab] = useState('view')
    const [editingMember, setEditingMember] =
        useState<SerializedMembership | null>(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [tierFilter, setTierFilter] = useState<string>('all')

    const membershipsQuery = useQuery({
        queryKey: ['admin-memberships'],
        queryFn: () => getMembershipsAction(),
        enabled: activeTab === 'view' || activeTab === 'add',
    })

    const memberships = membershipsQuery.data?.results ?? []
    const filteredMemberships = memberships.filter((member) => {
        if (
            searchQuery &&
            !member.companyName.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !member.contactName.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
            return false
        }
        if (statusFilter !== 'all' && member.status !== statusFilter) return false
        if (tierFilter !== 'all' && member.tier !== tierFilter) return false
        return true
    })

    const handleEdit = (member: SerializedMembership) => {
        setEditingMember(member)
        setActiveTab('add')
    }

    const handleCreate = () => {
        setEditingMember(null)
        setActiveTab('add')
    }

    const handleCloseForm = () => {
        setActiveTab('view')
        setEditingMember(null)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h2 className="text-xl font-bold text-brand-primary-900">Investors</h2>
                <p className="text-sm text-brand-primary-900/60">
                    Manage investors, tiers, and investment applications.
                </p>
            </div>

            <Tabs value={activeTab} className="w-full">
                <TabsContent
                    value="view"
                    className="space-y-6 border-none p-0 outline-none"
                >
                    <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-brand-primary-500/[0.02] border border-brand-primary-500/10 p-4 rounded-2xl">
                        <div className="flex flex-col sm:flex-row gap-3 flex-1">
                            <div className="relative flex-1 max-w-sm">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary-900/40" />
                                <Input
                                    placeholder="Search by company, contact, or ID..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-9 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors h-11"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-lg px-3 h-11 min-w-[120px] focus:border-brand-primary-500/50"
                            >
                                <option value="all" className="bg-white">
                                    All Status
                                </option>
                                {MEMBERSHIP_STATUSES.map((s) => (
                                    <option key={s} value={s} className="bg-white">
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={tierFilter}
                                onChange={(e) => setTierFilter(e.target.value)}
                                className="bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-lg px-3 h-11 min-w-[120px] focus:border-brand-primary-500/50"
                            >
                                <option value="all" className="bg-white">
                                    All Tiers
                                </option>
                                {MEMBERSHIP_TIERS.map((t) => (
                                    <option key={t} value={t} className="bg-white">
                                        {t}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Button
                            onClick={handleCreate}
                            className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-lg shadow-brand-primary-500/20 h-11 px-6 font-bold transition-all active:scale-[0.98]"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            New Investor
                        </Button>
                    </div>

                    {membershipsQuery.isLoading && memberships.length === 0 ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
                        </div>
                    ) : filteredMemberships.length === 0 ? (
                        <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/[0.02] backdrop-blur-md p-16 flex flex-col items-center justify-center text-center space-y-4">
                            <div className="h-16 w-16 rounded-2xl bg-brand-primary-500/10 border border-brand-primary-500/20 flex items-center justify-center shadow-inner">
                                <UserCheck className="h-8 w-8 text-brand-primary-400" />
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-brand-primary-900 text-lg font-bold">
                                    No investors found
                                </p>
                                <p className="text-brand-primary-900/60 text-sm max-w-xs mx-auto">
                                    {searchQuery
                                        ? "We couldn't find any investors matching your search query."
                                        : 'Grow your network by adding your first investor.'}
                                </p>
                            </div>
                            {searchQuery && (
                                <Button
                                    variant="ghost"
                                    onClick={() => setSearchQuery('')}
                                    className="text-brand-primary-400 hover:text-brand-primary-300 hover:bg-brand-primary-500/5 mt-2"
                                >
                                    Clear search
                                </Button>
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {filteredMemberships.map((member) => (
                                <MemberCard
                                    key={member._id}
                                    member={member}
                                    onEdit={() => handleEdit(member)}
                                    onRefresh={() =>
                                        queryClient.invalidateQueries({
                                            queryKey: ['admin-memberships'],
                                        })
                                    }
                                />
                            ))}
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="add" className="border-none p-0 outline-none">
                    <MemberForm
                        member={editingMember}
                        onClose={handleCloseForm}
                        onSuccess={() => {
                            queryClient.invalidateQueries({
                                queryKey: ['admin-memberships'],
                            })
                            handleCloseForm()
                        }}
                    />
                </TabsContent>
            </Tabs>
        </div>
    )
}
