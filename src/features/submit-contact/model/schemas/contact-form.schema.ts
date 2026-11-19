import { z } from 'zod';

import type { ArrayValues } from '@/shared/types/utility-types';
import { exists } from '@/shared/utils/exists';

const subjectOptions = [
    'athletes',
    'organizations',
    'events',
    'other',
] as const;

export type ContactSubject = ArrayValues<typeof subjectOptions>;

export const contactFormSchema = z
    .object({
        fullName: z
            .string()
            .min(1, 'Full name is required')
            .min(2, 'Full name must be at least 2 characters')
            .max(100, 'Full name must be less than 100 characters'),
        email: z
            .string()
            .min(1, 'Email is required')
            .email('Please enter a valid email address'),
        subject: z.enum(subjectOptions).nullable(),
        subjectEntityId: z.number().int().positive().nullable().optional(),
        subjectEntityName: z
            .string()
            .max(200, 'Subject item name must be less than 200 characters')
            .nullable()
            .optional(),
        message: z
            .string()
            .min(1, 'Message is required')
            .min(10, 'Message must be at least 10 characters')
            .max(2000, 'Message must be less than 2000 characters'),
    })
    .superRefine((data, ctx) => {
        if (!exists(data.subject)) {
            ctx.addIssue({
                code: 'custom',
                path: ['subject'],
                message: 'Subject is required',
            });
            return;
        }

        const requiresEntitySelection = data.subject !== 'other';

        if (requiresEntitySelection && !data.subjectEntityId) {
            ctx.addIssue({
                code: 'custom',
                path: ['subjectEntityId'],
                message: 'Please select an option for the chosen subject',
            });
        }

        if (requiresEntitySelection && !data.subjectEntityName) {
            ctx.addIssue({
                code: 'custom',
                path: ['subjectEntityId'],
                message: 'Please select an option for the chosen subject',
            });
        }
    });

export type ContactFormData = z.infer<typeof contactFormSchema>;
export { subjectOptions };
