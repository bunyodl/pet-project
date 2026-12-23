import { z } from 'zod';

import { passwordSchema } from '@/shared/schemas/password.schema';

export const signUpFormSchema = z.object({
    name: z.string().trim().min(1, 'Add your name so people know who you are'),
    email: z.string().min(1, 'Add your email').pipe(z.email("That email doesn't look right")),
    password: passwordSchema,
    agreed: z.boolean().refine(Boolean, 'Agree to the terms to continue'),
});

export type SignUpFormData = z.infer<typeof signUpFormSchema>;
