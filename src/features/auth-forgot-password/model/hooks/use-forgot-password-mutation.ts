import { useMutation } from '@tanstack/react-query';

import { requestPasswordReset } from '@/entities/user';

import type { ForgotPasswordFormData } from '../schemas/forgot-password-form.schema';

export function useForgotPasswordMutation() {
    return useMutation<void, Error, { data: ForgotPasswordFormData }>({
        // The form shows the message under its field.
        meta: { silentError: true },
        mutationFn: ({ data }) => requestPasswordReset(data.email),
    });
}
