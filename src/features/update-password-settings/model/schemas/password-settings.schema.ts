import { z } from 'zod';

import { passwordSchema } from '@/shared/schemas/password.schema';

export const passwordSettingsSchema = z
    .object({
        currentPassword: z.string().min(1, 'Current password is required'),
        newPassword: z.string().min(1, 'New password is required'),
        confirmNewPassword: z
            .string()
            .min(1, 'Please re-type your new password'),
    })
    .superRefine((data, ctx) => {
        const parsedPassword = passwordSchema.safeParse(data.newPassword);

        if (!parsedPassword.success) {
            for (const issue of parsedPassword.error.issues) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['newPassword'],
                    message: issue.message,
                });
            }
        }

        if (data.newPassword !== data.confirmNewPassword) {
            ctx.addIssue({
                code: 'custom',
                path: ['confirmNewPassword'],
                message: 'Passwords do not match',
            });
        }
    });

export type PasswordSettingsFormData = z.infer<typeof passwordSettingsSchema>;
