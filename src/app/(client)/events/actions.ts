'use server';

import { createRegistration, RegistrationSchema } from '@/lib/registrations';
import { revalidatePath } from 'next/cache';

export async function registerForEventAction(formData: FormData) {
    const data = {
        eventId: formData.get('eventId') as string,
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        organization: formData.get('organization') as string,
    };

    const validated = RegistrationSchema.safeParse(data);

    if (!validated.success) {
        return { error: 'Invalid data. Please check your entries.' };
    }

    try {
        await createRegistration(validated.data);
        revalidatePath('/events');
        return { success: true };
    } catch (e) {
        console.error('Registration failed:', e);
        return { error: 'Failed to register. Please try again later.' };
    }
}
