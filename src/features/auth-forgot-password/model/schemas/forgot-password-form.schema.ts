import { z } from 'zod';

export const forgotPasswordFormSchema = z.object({
    email: z.string().min(1, 'Add your email').pipe(z.email('That email doesn’t look right')),
});
