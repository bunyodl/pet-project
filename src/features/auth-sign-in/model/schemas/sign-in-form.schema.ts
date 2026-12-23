import { z } from 'zod';

export function isEmailIdentifier(identifier: string): boolean {
    return identifier.includes('@');
}

export const signInFormSchema = z.object({
    identifier: z
        .string()
        .trim()
        .min(1, 'Add your email')
        .refine(
            value => !isEmailIdentifier(value) || z.email().safeParse(value).success,
            "That email doesn't look right",
        ),
    password: z.string().min(1, 'Add your password'),
});

export type SignInFormData = z.infer<typeof signInFormSchema>;
