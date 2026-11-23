import { useMutation } from '@tanstack/react-query';

import { resetPassword } from '@/entities/user';

export function useResetPasswordMutation() {
    return useMutation<void, Error, { newPassword: string; token: string }>({
        meta: { silentError: true },
        mutationFn: resetPassword,
    });
}
