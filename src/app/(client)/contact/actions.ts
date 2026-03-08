'use server';

import { ContactFormSchema } from '@/lib/contact-schema';
import { createContactSubmission } from '@/lib/contact-submissions';
import { revalidatePath } from 'next/cache';

export async function submitContactForm(formData: any) {
    try {
        // Validate the data
        const validatedData = ContactFormSchema.parse(formData);

        // Save to database
        const result = await createContactSubmission(validatedData);

        if (!result.insertedId) {
            throw new Error('Failed to save submission');
        }

        // Revalidate admin inquiries page if needed
        revalidatePath('/admin/dashboard');

        return {
            success: true,
            message: 'Inquiry submitted successfully',
            id: result.insertedId.toString()
        };
    } catch (error: any) {
        console.error('Contact submission error:', error);
        return {
            success: false,
            message: error.errors?.[0]?.message || error.message || 'An unexpected error occurred'
        };
    }
}
