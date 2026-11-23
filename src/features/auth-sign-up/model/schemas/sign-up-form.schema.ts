import { z } from 'zod';

import { passwordSchema } from '@/shared/schemas/password.schema';

export const signUpFormSchema = z.object({
    name: z.string().trim().min(1, 'Name is required'),
    email: z
        .string()
        .min(1, 'E-mail is required')
        .pipe(
            z.email(
                'Please enter your email address using the format name@example.com',
            ),
        ),
    password: passwordSchema,
    agreed: z.boolean().refine(Boolean, 'Agree to the terms to continue'),
});

export type SignUpFormData = z.infer<typeof signUpFormSchema>;
