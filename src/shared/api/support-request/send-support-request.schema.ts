import { z } from 'zod';

export const sendSupportRequestSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(1, 'Full name is required')
        .min(2, 'Full name must be at least 2 characters')
        .max(100, 'Full name must be less than 100 characters'),
    email: z
        .string()
        .trim()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    subject: z
        .string()
        .trim()
        .min(1, 'Subject is required')
        .min(2, 'Subject must be at least 2 characters')
        .max(200, 'Subject must be less than 200 characters'),
    description: z
        .string()
        .trim()
        .min(1, 'Description is required')
        .min(10, 'Description must be at least 10 characters')
        .max(2000, 'Description must be less than 2000 characters'),
});

export type SendSupportRequestSchemaData = z.infer<
    typeof sendSupportRequestSchema
>;
