import { z } from 'zod';

import { passwordSchema } from '@/shared/schemas/password.schema';
import { usernameSchema } from '@/shared/schemas/username.schema';

export const signUpFormSchema = z
    .object({
        username: usernameSchema,
        email: z
            .string()
            .min(1, 'E-mail is required')
            .pipe(
                z.email(
                    'Please enter your email address using the format name@example.com',
                ),
            ),
        password: passwordSchema,
        confirmPassword: z.string().min(1, 'Please confirm your password'),
    })
    .refine(data => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export type SignUpFormData = z.infer<typeof signUpFormSchema>;
