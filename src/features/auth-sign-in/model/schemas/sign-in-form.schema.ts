import { z } from 'zod';

/** An identifier with an @ is an email; anything else is a username. */
export function isEmailIdentifier(identifier: string): boolean {
    return identifier.includes('@');
}

export const signInFormSchema = z.object({
    identifier: z
        .string()
        .trim()
        .min(1, 'E-mail or username is required')
        // Only emails get a format check; the API decides whether a username exists.
        .refine(
            value =>
                !isEmailIdentifier(value) || z.email().safeParse(value).success,
            'Please enter your email address using the format name@example.com',
        ),
    password: z.string().min(1, 'Password is required'),
});

export type SignInFormData = z.infer<typeof signInFormSchema>;
