import { z } from 'zod';

export const INVALID_EMAIL_MESSAGE =
    'Enter a valid email address, like name@example.com.';

export const forgotPasswordFormSchema = z.object({
    email: z.email(INVALID_EMAIL_MESSAGE),
});
