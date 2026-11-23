import { useMutation } from '@tanstack/react-query';

import { requestPasswordReset } from '@/entities/user';

export function useForgotPasswordMutation() {
    return useMutation<void, Error, string>({
        meta: { silentError: true },
        mutationFn: requestPasswordReset,
    });
}
