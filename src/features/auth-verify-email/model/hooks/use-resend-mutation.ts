import { useMutation } from '@tanstack/react-query';

import { resendVerificationEmail } from '../../api/resend-verification-email';

export function useResendMutation() {
    return useMutation<void, Error, string>({
        meta: { silentError: true },
        mutationFn: resendVerificationEmail,
    });
}
