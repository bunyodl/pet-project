import { z } from 'zod';

export const forgotPasswordFormSchema = z.object({
    email: z
        .string()
        .min(1, 'E-mail is required')
        .refine(
            value => z.email().safeParse(value).success,
            'Please enter your email address using the format name@example.com',
        ),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordFormSchema>;
