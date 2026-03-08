import { z } from 'zod';

export const ContactFormSchema = z.object({
    name: z.string().trim().min(1, 'Full name is required'),
    email: z.string().trim().email('Valid email is required'),
    phone: z.string().trim().optional().default(''),
    company: z.string().trim().optional().default(''),
    subject: z.string().trim().min(1, 'Reason for contact is required'),
    priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
    message: z.string().trim().min(1, 'Message is required'),
    membershipInterest: z.boolean().default(false),
    eventInquiry: z.boolean().default(false),
    partnershipInquiry: z.boolean().default(false),
});

export type ContactFormValues = z.infer<typeof ContactFormSchema>;
