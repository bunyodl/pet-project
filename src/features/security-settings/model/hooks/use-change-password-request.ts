import { useRef } from 'react';

import { extractApiErrorMessage } from '@/shared/api/extract-api-error';
import { showToast } from '@/shared/ui/show-toast';

import { PASSWORD_FAILED_MESSAGE, PASSWORD_UPDATED_MESSAGE } from '../../config/security-messages';
import { WrongPasswordError } from '../../lib/wrong-password-error';
import { useUpdatePasswordSettingsMutation } from './use-update-password-settings-mutation';

interface PasswordChange {
    currentPassword: string;
    newPassword: string;
}

export function useChangePasswordRequest(onDone: () => void) {
    const mutation = useUpdatePasswordSettingsMutation();
    const sending = useRef(false);
    const wrongPassword = mutation.error instanceof WrongPasswordError;

    const save = (change: PasswordChange) => {
        sending.current = true;
        mutation.mutate(change, {
            onSuccess: () => {
                showToast({ message: PASSWORD_UPDATED_MESSAGE });
                onDone();
            },
            onSettled: () => {
                sending.current = false;
            },
        });
    };

    const clearError = () => {
        if (mutation.isError) {
            mutation.reset();
        }
    };

    return {
        isSending: () => sending.current,
        save,
        clearError,
        wrongPassword,
        serverError:
            mutation.error && !wrongPassword
                ? extractApiErrorMessage(mutation.error, PASSWORD_FAILED_MESSAGE)
                : null,
        isPending: mutation.isPending,
    };
}
