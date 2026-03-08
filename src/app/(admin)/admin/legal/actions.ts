'use server';

import { updateLegalContent } from '@/lib/legal-content';
import { revalidatePath } from 'next/cache';

export async function updateLegalContentAction(type: 'terms' | 'privacy' | 'event-agreement' | 'code-of-conduct', content: string) {
    try {
        await updateLegalContent(type, content);
        revalidatePath('/terms-of-service');
        revalidatePath('/privacy');
        revalidatePath('/legal/event-agreement');
        revalidatePath('/legal/code-of-conduct');
        return { success: true };
    } catch (error) {
        console.error('Action error:', error);
        return { success: false, message: 'Failed to update content' };
    }
}
