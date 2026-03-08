'use client'

import { useEffect, useState, useTransition } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
    CalendarDays,
    Plus,
    Edit,
    Trash2,
    Search,
    X,
    MapPin,
    Users,
    Star,
    Clock,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import {
    createEventAction,
    updateEventAction,
    deleteEventAction,
    getEventsAction,
    updateEventStatusAction,
    getRegistrationsAction,
    deleteRegistrationAction,
} from '@/app/(admin)/admin/events/actions'
import {
    EventFormSchema,
    type EventFormValues,
} from '@/lib/events-schema'
import {
    EVENT_TYPES,
    EVENT_STATUSES,
    EVENT_CATEGORIES,
    type EventStatus,
} from '@/lib/events-constants'
import { ImageUpload } from '@/components/admin/ImageUpload'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'

interface SerializedEvent {
    _id: string
    title: string
    description: string
    type: string
    category: string
    status: string
    location: string
    venue: string
    startDate: string
    endDate: string
    maxAttendees: number
    currentAttendees: number
    featured: boolean
    imageUrl: string
    speakers: string
    registrationUrl: string
    createdAt: string
    updatedAt: string
}

const defaultFormData: EventFormValues = {
    title: '',
    description: '',
    type: 'Networking',
    category: 'General',
    status: 'draft',
    location: '',
    venue: '',
    startDate: '',
    endDate: '',
    maxAttendees: 50,
    featured: false,
    imageUrl: '',
    speakers: '',
    registrationUrl: '',
}

const STATUS_COLORS: Record<string, string> = {
    draft: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    published: 'bg-green-500/10 text-green-400 border-green-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
    completed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
}

function FieldError({ message }: { message?: string }) {
    if (!message) return null
    return (
        <p className="text-xs text-red-400 font-medium mt-1 px-1">{message}</p>
    )
}

function EventForm({
    event,
    onClose,
    onSuccess,
}: {
    event?: SerializedEvent | null
    onClose: () => void
    onSuccess: () => void
}) {
    const [isPending, startTransition] = useTransition()
    const {
        register,
        control,
        handleSubmit,
        setError,
        reset,
        formState: { errors },
    } = useForm<EventFormValues>({
        resolver: zodResolver(EventFormSchema) as any,
        defaultValues: event
            ? {
                title: event.title,
                description: event.description,
                type: event.type as EventFormValues['type'],
                category: event.category as EventFormValues['category'],
                status: event.status as EventFormValues['status'],
                location: event.location,
                venue: event.venue,
                startDate: event.startDate ? event.startDate.slice(0, 16) : '',
                endDate: event.endDate ? event.endDate.slice(0, 16) : '',
                maxAttendees: event.maxAttendees,
                featured: event.featured,
                imageUrl: event.imageUrl,
                speakers: event.speakers,
                registrationUrl: event.registrationUrl || '',
            }
            : defaultFormData,
    })

    useEffect(() => {
        reset(
            event
                ? {
                    title: event.title,
                    description: event.description,
                    type: event.type as EventFormValues['type'],
                    category: event.category as EventFormValues['category'],
                    status: event.status as EventFormValues['status'],
                    location: event.location,
                    venue: event.venue,
                    startDate: event.startDate ? event.startDate.slice(0, 16) : '',
                    endDate: event.endDate ? event.endDate.slice(0, 16) : '',
                    maxAttendees: event.maxAttendees,
                    featured: event.featured,
                    imageUrl: event.imageUrl,
                    speakers: event.speakers,
                    registrationUrl: event.registrationUrl || '',
                }
                : defaultFormData,
        )
    }, [event, reset])

    const onSubmit = async (data: EventFormValues) => {
        startTransition(async () => {
            const form = new FormData()
            form.append('title', data.title)
            form.append('description', data.description)
            form.append('type', data.type)
            form.append('category', data.category)
            form.append('status', data.status)
            form.append('location', data.location)
            form.append('venue', data.venue ?? '')
            form.append('startDate', data.startDate)
            form.append('endDate', data.endDate)
            form.append('maxAttendees', String(data.maxAttendees))
            form.append('featured', String(data.featured))
            form.append('imageUrl', data.imageUrl ?? '')
            form.append('speakers', data.speakers ?? '')
            form.append('registrationUrl', data.registrationUrl ?? '')

            try {
                const result = event
                    ? await updateEventAction(event._id, form)
                    : await createEventAction(form)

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
                            setError(key as keyof EventFormValues, {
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
                console.error('Error saving event:', error)
                setError('root', { message: 'Failed to save event.' })
            }
        })
    }

    return (
        <div className="bg-white border border-brand-primary-500/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
                <div>
                    <h2 className="text-xl font-bold text-brand-primary-900 flex items-center gap-2">
                        {event ? (
                            <Edit className="w-5 h-5 text-brand-primary-400" />
                        ) : (
                            <Plus className="w-5 h-5 text-brand-primary-400" />
                        )}
                        {event ? 'Edit Event' : 'New Event'}
                    </h2>
                    <p className="text-xs text-brand-primary-900/40 mt-1">
                        {event
                            ? 'Update the event details.'
                            : 'Create a new networking event.'}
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
                onSubmit={handleSubmit(onSubmit as any)}
                className="p-4 sm:p-6 space-y-8 sm:space-y-10 max-w-4xl mx-auto"
            >
                {/* Basic Information */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-lg">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider">
                        Basic Information
                    </h3>

                    <div className="space-y-2.5">
                        <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                            Event Title
                        </label>
                        <Input
                            {...register('title')}
                            placeholder="e.g. Tech Innovators Networking Summit"
                            className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-12 sm:h-14 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 focus:ring-brand-primary-500/20 transition-all text-lg font-medium"
                        />
                        <FieldError message={errors.title?.message} />
                    </div>

                    <div className="space-y-2.5">
                        <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                            Description
                        </label>
                        <textarea
                            {...register('description')}
                            placeholder="Describe the event..."
                            rows={4}
                            className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 focus:ring-brand-primary-500/20 transition-all rounded-lg px-4 py-3 text-sm resize-none"
                        />
                        <FieldError message={errors.description?.message} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Type
                            </label>
                            <select
                                {...register('type')}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 h-11 rounded-lg px-3 text-sm focus:border-brand-primary-500/50 transition-colors"
                            >
                                {EVENT_TYPES.map((type) => (
                                    <option key={type} value={type} className="bg-white">
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Category
                            </label>
                            <select
                                {...register('category')}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 h-11 rounded-lg px-3 text-sm focus:border-brand-primary-500/50 transition-colors"
                            >
                                {EVENT_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="bg-white">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Status
                            </label>
                            <select
                                {...register('status')}
                                className="w-full bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 h-11 rounded-lg px-3 text-sm focus:border-brand-primary-500/50 transition-colors"
                            >
                                {EVENT_STATUSES.map((status) => (
                                    <option
                                        key={status}
                                        value={status}
                                        className="bg-white"
                                    >
                                        {status.charAt(0).toUpperCase() + status.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {errors.root?.message ? (
                        <p className="text-sm text-red-400 font-medium bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                            {errors.root.message}
                        </p>
                    ) : null}
                </div>

                {/* Location & Dates */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-lg">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider">
                        Location &amp; Schedule
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Location
                            </label>
                            <Input
                                {...register('location')}
                                placeholder="e.g. San Francisco, CA"
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors"
                            />
                            <FieldError message={errors.location?.message} />
                        </div>

                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Venue
                            </label>
                            <Input
                                {...register('venue')}
                                placeholder="e.g. Convention Center"
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Start Date &amp; Time
                            </label>
                            <Input
                                type="datetime-local"
                                {...register('startDate')}
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 focus:border-brand-primary-500/50 transition-colors [color-scheme:light]"
                            />
                            <FieldError message={errors.startDate?.message} />
                        </div>

                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                End Date &amp; Time
                            </label>
                            <Input
                                type="datetime-local"
                                {...register('endDate')}
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 focus:border-brand-primary-500/50 transition-colors [color-scheme:light]"
                            />
                            <FieldError message={errors.endDate?.message} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2.5">
                            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                                Max Attendees
                            </label>
                            <Input
                                type="number"
                                {...register('maxAttendees')}
                                min={1}
                                className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 focus:border-brand-primary-500/50 transition-colors"
                            />
                            <FieldError message={errors.maxAttendees?.message} />
                        </div>

                        <div className="flex items-center gap-3 pt-6">
                            <Controller
                                control={control}
                                name="featured"
                                render={({ field }) => (
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={field.value}
                                            onChange={field.onChange}
                                            className="w-5 h-5 rounded border-brand-primary-500/20 bg-brand-primary-500/5 text-brand-primary-500 focus:ring-brand-primary-500/20"
                                        />
                                        <span className="text-sm text-brand-primary-900/60 font-medium">
                                            Featured Event
                                        </span>
                                    </label>
                                )}
                            />
                        </div>
                    </div>
                </div>

                {/* Extras */}
                <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-lg">
                    <h3 className="text-sm font-semibold text-brand-primary-400 uppercase tracking-wider">
                        Additional Details
                    </h3>

                    <div className="space-y-2.5">
                        <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                            Speakers (comma-separated)
                        </label>
                        <Input
                            {...register('speakers')}
                            placeholder="e.g. John Doe, Jane Smith"
                            className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors"
                        />
                    </div>

                    <div className="space-y-2.5">
                        <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                            Registration URL
                        </label>
                        <Input
                            {...register('registrationUrl')}
                            placeholder="https://..."
                            className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors"
                        />
                    </div>
                </div>

                {/* Image */}
                <div className="space-y-4">
                    <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
                        Event Image
                    </label>
                    <div className="rounded-2xl overflow-hidden border border-brand-primary-500/10 shadow-lg bg-brand-primary-500/5">
                        <Controller
                            control={control}
                            name="imageUrl"
                            render={({ field }) => (
                                <ImageUpload
                                    value={field.value ?? ''}
                                    onChange={field.onChange}
                                    route="eventImage"
                                />
                            )}
                        />
                    </div>
                </div>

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
                            : event
                                ? 'Update Event'
                                : 'Create Event'}
                    </Button>
                </div>
            </form>
        </div>
    )
}

function EventCard({
    event,
    onEdit,
    onViewRegistrations,
    onRefresh,
}: {
    event: SerializedEvent
    onEdit: () => void
    onViewRegistrations: (eventId: string, eventTitle: string) => void
    onRefresh: () => void
}) {
    const [isPending, startTransition] = useTransition()
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

    const handleDelete = () => {
        startTransition(async () => {
            await deleteEventAction(event._id)
            setIsDeleteDialogOpen(false)
            onRefresh()
        })
    }

    const handleStatusChange = (newStatus: EventStatus) => {
        startTransition(async () => {
            await updateEventStatusAction(event._id, newStatus)
            onRefresh()
        })
    }

    const statusClass = STATUS_COLORS[event.status] ?? STATUS_COLORS.draft

    return (
        <div className="w-full border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.03] p-5 hover:border-brand-primary-500/30 hover:bg-brand-primary-500/[0.05] transition-all group overflow-hidden">
            <div className="flex items-start gap-6">
                <div className="relative shrink-0">
                    <div className="w-20 h-20 rounded-xl border border-brand-primary-500/10 overflow-hidden bg-brand-primary-500/5 flex items-center justify-center group-hover:bg-brand-primary-500/10 transition-colors shadow-inner">
                        {event.imageUrl ? (
                            <img
                                src={event.imageUrl}
                                alt={event.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        ) : (
                            <CalendarDays className="w-8 h-8 text-brand-primary-900/20" />
                        )}
                    </div>
                    {event.featured && (
                        <div className="absolute -bottom-1.5 -right-1.5">
                            <div className="h-6 w-6 rounded-lg flex items-center justify-center border-2 border-brand-primary-500/20 shadow-lg bg-yellow-500 text-white">
                                <Star className="w-3 h-3" />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-1 min-w-0 py-1">
                    <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="min-w-0">
                            <h3 className="text-brand-primary-900 text-lg font-bold truncate leading-none mb-2 group-hover:text-brand-primary-500 transition-colors">
                                {event.title}
                            </h3>
                            <div className="flex items-center gap-2 flex-wrap text-xs text-brand-primary-900/40 font-medium">
                                <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${statusClass}`}
                                >
                                    {event.status}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-brand-primary-900/10" />
                                <span>{event.type}</span>
                                <span className="w-1 h-1 rounded-full bg-brand-primary-900/10" />
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {event.location}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 duration-200">
                            <select
                                value={event.status}
                                onChange={(e) =>
                                    handleStatusChange(e.target.value as EventStatus)
                                }
                                disabled={isPending}
                                className="bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-lg px-2 py-1.5 cursor-pointer focus:border-brand-primary-500/50"
                            >
                                {EVENT_STATUSES.map((s) => (
                                    <option key={s} value={s} className="bg-white">
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                ))}
                            </select>
                            <button
                                onClick={onEdit}
                                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500 transition-colors cursor-pointer"
                                title="Edit Event"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => onViewRegistrations(event._id, event.title)}
                                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500 transition-colors cursor-pointer"
                                title="View Registrations"
                            >
                                <Users className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setIsDeleteDialogOpen(true)}
                                disabled={isPending}
                                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-red-500/10 hover:text-red-600 transition-colors cursor-pointer"
                                title="Delete Event"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-brand-primary-900/40">
                        <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(event.startDate).toLocaleDateString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                            })}
                        </span>
                        <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {event.currentAttendees}/{event.maxAttendees} attendees
                        </span>
                    </div>
                </div>
            </div>

            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="max-w-md bg-white border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-brand-primary-900 flex items-center gap-2">
                            <Trash2 className="w-5 h-5 text-red-500" />
                            Delete Event
                        </DialogTitle>
                        <DialogDescription className="text-brand-primary-900/60 pt-2">
                            Are you sure you want to delete{' '}
                            <span className="text-brand-primary-900 font-medium">
                                &quot;{event.title}&quot;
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

function RegistrationsModal({
    eventId,
    eventTitle,
    isOpen,
    onClose,
}: {
    eventId: string
    eventTitle: string
    isOpen: boolean
    onClose: () => void
}) {
    const [currentPage, setCurrentPage] = useState(1)
    const [isDeleting, setIsDeleting] = useState<string | null>(null)
    
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['event-registrations', eventId, currentPage],
        queryFn: () => getRegistrationsAction(eventId, currentPage, 10),
        enabled: isOpen && !!eventId,
    })

    const registrations = data?.results ?? []
    const totalPages = data?.totalPages ?? 1
    const total = data?.total ?? 0

    const handleDelete = async (id: string) => {
        setIsDeleting(id)
        try {
            await deleteRegistrationAction(id)
            refetch()
        } catch (error) {
            console.error('Failed to delete registration:', error)
        } finally {
            setIsDeleting(null)
        }
    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    const handlePrevious = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1)
        }
    }

    const handleNext = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1)
        }
    }

    // Reset page when modal opens/closes
    useEffect(() => {
        if (!isOpen) {
            setCurrentPage(1)
        }
    }, [isOpen])

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl bg-white border-brand-primary-500/10 text-brand-primary-900 shadow-2xl p-0 overflow-hidden">
                <DialogHeader className="p-6 border-b border-brand-primary-500/10 bg-brand-primary-500/[0.02]">
                    <DialogTitle className="text-xl font-bold text-brand-primary-900 flex items-center gap-3">
                        <Users className="w-6 h-6 text-brand-primary-500" />
                        Registrations for &quot;{eventTitle}&quot;
                    </DialogTitle>
                    <DialogDescription className="text-brand-primary-900/50 mt-1">
                        View all people who have signed up for this event. ({total} total)
                    </DialogDescription>
                </DialogHeader>

                <div className="max-h-[60vh] overflow-y-auto p-6">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
                        </div>
                    ) : registrations.length === 0 ? (
                        <div className="text-center py-12 space-y-3">
                            <div className="w-16 h-16 bg-brand-primary-500/5 rounded-full flex items-center justify-center mx-auto">
                                <Users className="w-8 h-8 text-brand-primary-900/20" />
                            </div>
                            <p className="text-brand-primary-900/60 font-medium">No registrations yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="grid grid-cols-4 gap-4 px-4 py-2 bg-brand-primary-500/5 rounded-lg text-[10px] uppercase tracking-wider font-bold text-brand-primary-900/40">
                                <div>Attendee</div>
                                <div>Organization</div>
                                <div>Registered On</div>
                                <div>Actions</div>
                            </div>
                            <div className="divide-y divide-brand-primary-500/10">
                                {registrations.map((reg: any) => (
                                    <div key={reg._id} className="grid grid-cols-4 gap-4 px-4 py-4 items-center">
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-brand-primary-900 truncate">{reg.name}</p>
                                            <p className="text-xs text-brand-primary-900/40 truncate">{reg.email}</p>
                                        </div>
                                        <div className="text-sm text-brand-primary-900/70 truncate">
                                            {reg.organization}
                                        </div>
                                        <div className="text-xs text-brand-primary-900/40">
                                            {new Date(reg.createdAt).toLocaleDateString(undefined, {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleDelete(reg._id)}
                                                disabled={isDeleting === reg._id}
                                                className="p-2 rounded-lg text-red-500/60 hover:bg-red-500/10 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                                title="Delete Registration"
                                            >
                                                {isDeleting === reg._id ? (
                                                    <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <Trash2 className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-between pt-4 border-t border-brand-primary-500/10">
                                    <div className="text-sm text-brand-primary-900/60">
                                        Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, total)} of {total} registrations
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={handlePrevious}
                                            disabled={currentPage === 1}
                                            className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                                                let pageNum
                                                if (totalPages <= 5) {
                                                    pageNum = i + 1
                                                } else if (currentPage <= 3) {
                                                    pageNum = i + 1
                                                } else if (currentPage >= totalPages - 2) {
                                                    pageNum = totalPages - 4 + i
                                                } else {
                                                    pageNum = currentPage - 2 + i
                                                }
                                                
                                                return (
                                                    <button
                                                        key={pageNum}
                                                        onClick={() => handlePageChange(pageNum)}
                                                        className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                                                            currentPage === pageNum
                                                                ? 'bg-brand-primary-500 text-white'
                                                                : 'text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500'
                                                        }`}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                        <button
                                            onClick={handleNext}
                                            disabled={currentPage === totalPages}
                                            className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-500 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <DialogFooter className="p-6 bg-brand-primary-500/[0.02] border-t border-brand-primary-500/10">
                    <DialogClose asChild>
                        <Button
                            variant="ghost"
                            className="text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 cursor-pointer"
                        >
                            Close
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export function EventsSection() {
    const queryClient = useQueryClient()
    const [activeTab, setActiveTab] = useState('view')
    const [editingEvent, setEditingEvent] = useState<SerializedEvent | null>(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [typeFilter, setTypeFilter] = useState<string>('all')
    const [viewRegistrations, setViewRegistrations] = useState<{ id: string, title: string } | null>(null)

    const eventsQuery = useQuery({
        queryKey: ['admin-events'],
        queryFn: () => getEventsAction(),
        enabled: activeTab === 'view' || activeTab === 'add',
    })

    const events = eventsQuery.data?.results ?? []
    const filteredEvents = events.filter((event) => {
        if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false
        }
        if (statusFilter !== 'all' && event.status !== statusFilter) return false
        if (typeFilter !== 'all' && event.type !== typeFilter) return false
        return true
    })

    const handleEdit = (event: SerializedEvent) => {
        setEditingEvent(event)
        setActiveTab('add')
    }

    const handleViewRegistrations = (id: string, title: string) => {
        setViewRegistrations({ id, title })
    }

    const handleCreate = () => {
        setEditingEvent(null)
        setActiveTab('add')
    }

    const handleCloseForm = () => {
        setActiveTab('view')
        setEditingEvent(null)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h2 className="text-xl font-bold text-brand-primary-900">Events</h2>
                <p className="text-sm text-brand-primary-900/60">
                    Create and manage networking events, conferences, and meetups.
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
                                    placeholder="Search events..."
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
                                {EVENT_STATUSES.map((s) => (
                                    <option key={s} value={s} className="bg-white">
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="bg-brand-primary-500/5 border border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-lg px-3 h-11 min-w-[120px] focus:border-brand-primary-500/50"
                            >
                                <option value="all" className="bg-white">
                                    All Types
                                </option>
                                {EVENT_TYPES.map((t) => (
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
                            New Event
                        </Button>
                    </div>

                    {eventsQuery.isLoading && events.length === 0 ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
                        </div>
                    ) : filteredEvents.length === 0 ? (
                        <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/[0.02] backdrop-blur-md p-16 flex flex-col items-center justify-center text-center space-y-4">
                            <div className="h-16 w-16 rounded-2xl bg-brand-primary-500/10 border border-brand-primary-500/20 flex items-center justify-center shadow-inner">
                                <CalendarDays className="h-8 w-8 text-brand-primary-400" />
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-brand-primary-900 text-lg font-bold">
                                    No events found
                                </p>
                                <p className="text-brand-primary-900/60 text-sm max-w-xs mx-auto">
                                    {searchQuery
                                        ? "We couldn't find any events matching your search query."
                                        : 'Start building your calendar by creating your first event.'}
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
                            {filteredEvents.map((event) => (
                                <EventCard
                                    key={event._id}
                                    event={event}
                                    onEdit={() => handleEdit(event)}
                                    onViewRegistrations={handleViewRegistrations}
                                    onRefresh={() =>
                                        queryClient.invalidateQueries({
                                            queryKey: ['admin-events'],
                                        })
                                    }
                                />
                            ))}
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="add" className="border-none p-0 outline-none">
                    <EventForm
                        event={editingEvent}
                        onClose={handleCloseForm}
                        onSuccess={() => {
                            queryClient.invalidateQueries({
                                queryKey: ['admin-events'],
                            })
                            handleCloseForm()
                        }}
                    />
                </TabsContent>
            </Tabs>

            <RegistrationsModal
                isOpen={!!viewRegistrations}
                onClose={() => setViewRegistrations(null)}
                eventId={viewRegistrations?.id ?? ''}
                eventTitle={viewRegistrations?.title ?? ''}
            />
        </div>
    )
}
