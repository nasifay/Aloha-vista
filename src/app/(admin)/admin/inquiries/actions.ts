'use server';

import { listContactSubmissions, getContactSubmission, updateContactSubmissionStatus } from '@/lib/contact-submissions';
import { revalidatePath } from 'next/cache';

export async function getInquiriesAction() {
    try {
        const inquiries = await listContactSubmissions();
        const serializedInquiries = inquiries.map((inquiry) => ({
            ...inquiry,
            _id: inquiry._id.toString(),
            createdAt: inquiry.createdAt?.toISOString() || new Date().toISOString(),
            updatedAt: inquiry.updatedAt?.toISOString() || new Date().toISOString(),
        }));
        return { success: true, results: serializedInquiries };
    } catch (error: any) {
        console.error('Failed to fetch inquiries:', error);
        return { success: false, message: error.message };
    }
}

export async function updateInquiryStatusAction(id: string, status: any) {
    try {
        await updateContactSubmissionStatus(id, status);
        revalidatePath('/admin/dashboard');
        return { success: true };
    } catch (error: any) {
        console.error('Failed to update inquiry status:', error);
        return { success: false, message: error.message };
    }
}
