import { useRouter } from 'expo-router';

import { ResetLinkRejectedError } from '@/entities/user';

import { routes } from '@/shared/config/routes';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { useResetPasswordMutation } from './use-reset-password-mutation';

export function useResetPasswordSubmit(token: string) {
    const router = useRouter();
    const resetPassword = useResetPasswordMutation();

    const save = (password: string) => {
        if (resetPassword.isPending || !requireOnline()) {
            return;
        }

        resetPassword.mutate(
            { newPassword: password, token },
            {
                onSuccess: () => router.replace(routes.resetPasswordDone),
                onError: error => {
                    if (error instanceof ResetLinkRejectedError) {
                        router.setParams({ token: undefined });
                    }
                },
            },
        );
    };

    const serverError =
        resetPassword.isError && !(resetPassword.error instanceof ResetLinkRejectedError)
            ? resetPassword.error.message
            : null;

    return { save, pending: resetPassword.isPending, serverError };
}
