'use client';

import { useEffect, useMemo, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search, Mail, Building2, CalendarDays, MessageSquare, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { getInquiriesAction, updateInquiryStatusAction } from '@/app/(admin)/admin/inquiries/actions';
import { cn } from '@/lib/utils';

type SerializedInquiry = {
    _id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    subject: string;
    priority: 'low' | 'normal' | 'high' | 'urgent';
    message: string;
    membershipInterest: boolean;
    eventInquiry: boolean;
    partnershipInquiry: boolean;
    status: 'pending' | 'reviewed' | 'responded' | 'archived';
    createdAt: string;
    updatedAt: string;
};

const PRIORITY_COLORS = {
    low: 'bg-green-100 text-green-700 border-green-200',
    normal: 'bg-blue-100 text-blue-700 border-blue-200',
    high: 'bg-orange-100 text-orange-700 border-orange-200',
    urgent: 'bg-red-100 text-red-700 border-red-200',
};

const STATUS_ICONS = {
    pending: <Clock className="w-3 h-3" />,
    reviewed: <Search className="w-3 h-3" />,
    responded: <CheckCircle className="w-3 h-3" />,
    archived: <AlertCircle className="w-3 h-3" />,
};

export function InquiriesSection() {
    const [query, setQuery] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<SerializedInquiry | null>(null);
    const pageSize = 8;
    const queryClient = useQueryClient();

    const inquiriesQuery = useQuery({
        queryKey: ['admin-inquiries'],
        queryFn: () => getInquiriesAction(),
    });

    const inquiries = inquiriesQuery.data?.results ?? [];

    const updateStatusMutation = useMutation({
        mutationFn: ({ id, status }: { id: string; status: SerializedInquiry['status'] }) =>
            updateInquiryStatusAction(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-inquiries'] });
            if (selected) {
                // Refresh selected item if it's open
                const updatedInquiries = queryClient.getQueryData(['admin-inquiries']) as any;
                if (updatedInquiries?.results) {
                    const updated = updatedInquiries.results.find((i: any) => i._id === selected._id);
                    if (updated) setSelected(updated);
                }
            }
        }
    });

    const filtered = useMemo(() => {
        const q = query.toLowerCase();
        return inquiries.filter((item) => {
            const matchesQuery =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.email.toLowerCase().includes(q) ||
                item.company.toLowerCase().includes(q) ||
                item.subject.toLowerCase().includes(q) ||
                item.message.toLowerCase().includes(q);
            const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter;
            const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
            return matchesQuery && matchesPriority && matchesStatus;
        });
    }, [query, inquiries, priorityFilter, statusFilter]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

    useEffect(() => {
        setPage(1);
    }, [query, priorityFilter, statusFilter]);

    const handlePageChange = (next: number) => {
        const clamped = Math.min(Math.max(next, 1), totalPages);
        setPage(clamped);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-brand-primary-900">Contact Inquiries</h2>
                    <span className="px-2 py-0.5 rounded-full bg-brand-primary-500/10 text-brand-primary-600 text-[10px] font-bold uppercase tracking-wider">
                        {inquiries.filter((i) => i.status === 'pending').length} New
                    </span>
                </div>
                <p className="text-sm text-brand-primary-900/60">
                    Manage messages and support requests from the contact form.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-brand-primary-500/[0.02] border border-brand-primary-500/10 p-4 rounded-2xl">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary-900/40" />
                    <Input
                        placeholder="Search inquiries..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="pl-9 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors h-11"
                    />
                </div>
                <div className="flex flex-wrap gap-3">
                    <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                        <SelectTrigger className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 w-[140px]">
                            <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
                            <SelectItem value="all">All Priorities</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="normal">Normal</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-11 w-[140px]">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-brand-primary-500/10 text-brand-primary-900">
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="reviewed">Reviewed</SelectItem>
                            <SelectItem value="responded">Responded</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {inquiriesQuery.isLoading && inquiries.length === 0 ? (
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/5 backdrop-blur-md p-12 text-center text-brand-primary-900/40">
                    No inquiries found matching your filters.
                </div>
            ) : (
                <div className="grid gap-4">
                    {paged.map((inquiry) => (
                        <div
                            key={inquiry._id}
                            className={cn(
                                "w-full border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.03] p-5 hover:border-brand-primary-500/30 hover:bg-brand-primary-500/5 transition-all text-left group",
                                inquiry.status === 'pending' && "border-l-4 border-l-brand-orange-500"
                            )}
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelected(inquiry)}
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-brand-primary-900 font-bold truncate">
                                            {inquiry.name}
                                        </h3>
                                        <span className={cn(
                                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                            PRIORITY_COLORS[inquiry.priority]
                                        )}>
                                            {inquiry.priority}
                                        </span>
                                        <span className="text-[10px] bg-brand-primary-900/10 text-brand-primary-900/60 px-2 py-0.5 rounded uppercase font-bold flex items-center gap-1">
                                            {STATUS_ICONS[inquiry.status]}
                                            {inquiry.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-brand-primary-900/60">
                                        <div className="flex items-center gap-1">
                                            <Mail className="w-3.5 h-3.5" />
                                            {inquiry.email}
                                        </div>
                                        {inquiry.company && (
                                            <div className="flex items-center gap-1">
                                                <Building2 className="w-3.5 h-3.5" />
                                                {inquiry.company}
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1">
                                            <CalendarDays className="w-3.5 h-3.5" />
                                            {new Date(inquiry.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="text-xs font-semibold text-brand-primary-900/40 group-hover:text-brand-primary-900 transition-colors">
                                        View Details
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {filtered.length > 0 && (
                <div className="flex items-center justify-between pt-2">
                    <p className="text-xs text-brand-primary-900/40">
                        Page {page} of {totalPages} · {filtered.length} total
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePageChange(page - 1)}
                            disabled={page <= 1}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePageChange(page + 1)}
                            disabled={page >= totalPages}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}

            <Dialog open={Boolean(selected)} onOpenChange={() => setSelected(null)}>
                <DialogContent className="max-w-2xl bg-white border-brand-primary-500/10 text-brand-primary-900 p-0 overflow-hidden shadow-2xl">
                    {selected && (
                        <>
                            <div className="px-6 py-5 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                            PRIORITY_COLORS[selected.priority]
                                        )}>
                                            {selected.priority} Priority
                                        </span>
                                        <span className="text-[10px] bg-brand-primary-900/10 text-brand-primary-900/60 px-2 py-0.5 rounded uppercase font-bold flex items-center gap-1">
                                            {STATUS_ICONS[selected.status]}
                                            {selected.status}
                                        </span>
                                    </div>
                                    <Select
                                        defaultValue={selected.status}
                                        onValueChange={(val) => updateStatusMutation.mutate({ id: selected._id, status: val as any })}
                                    >
                                        <SelectTrigger className="h-8 w-32 text-[10px] font-bold uppercase">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="reviewed">Reviewed</SelectItem>
                                            <SelectItem value="responded">Responded</SelectItem>
                                            <SelectItem value="archived">Archived</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <DialogTitle className="text-2xl font-bold">{selected.name}</DialogTitle>
                                <div className="text-sm text-brand-primary-900/60">
                                    Submitted {new Date(selected.createdAt).toLocaleString()}
                                </div>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">Email</p>
                                        <p className="text-sm font-medium">{selected.email}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">Phone</p>
                                        <p className="text-sm font-medium">{selected.phone || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">Company</p>
                                        <p className="text-sm font-medium">{selected.company || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">Reason</p>
                                        <p className="text-sm font-medium">{selected.subject}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">Interests</p>
                                    <div className="flex flex-wrap gap-2">
                                        {selected.membershipInterest && (
                                            <span className="px-2 py-1 rounded-full bg-brand-orange-50 text-brand-orange-600 text-[10px] font-bold border border-brand-orange-100 uppercase">
                                                Membership
                                            </span>
                                        )}
                                        {selected.eventInquiry && (
                                            <span className="px-2 py-1 rounded-full bg-brand-orange-50 text-brand-orange-600 text-[10px] font-bold border border-brand-orange-100 uppercase">
                                                Events
                                            </span>
                                        )}
                                        {selected.partnershipInquiry && (
                                            <span className="px-2 py-1 rounded-full bg-brand-orange-50 text-brand-orange-600 text-[10px] font-bold border border-brand-orange-100 uppercase">
                                                Partnership
                                            </span>
                                        )}
                                        {!selected.membershipInterest && !selected.eventInquiry && !selected.partnershipInquiry && (
                                            <span className="text-xs text-brand-primary-900/40 italic">No specific products selected</span>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2 bg-brand-primary-500/5 p-5 rounded-2xl border border-brand-primary-500/10">
                                    <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest flex items-center gap-2">
                                        <MessageSquare className="w-3 h-3" /> Message
                                    </p>
                                    <p className="text-sm text-brand-primary-900/80 whitespace-pre-wrap leading-relaxed">
                                        {selected.message}
                                    </p>
                                </div>

                                <div className="flex justify-end gap-3 pt-4 border-t border-brand-primary-500/10">
                                    <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
                                    <Button asChild className="bg-brand-primary-900 text-white hover:bg-black">
                                        <a href={`mailto:${selected.email}?subject=Re: Inquiry - ${selected.subject}`}>
                                            Reply via Email
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
