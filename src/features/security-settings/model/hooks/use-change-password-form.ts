import { useState } from 'react';

import { requireOnline } from '@/shared/lib/offline/require-online';

import { currentPasswordError } from '../../lib/current-password-error';
import { useChangePasswordRequest } from './use-change-password-request';
import { useNewPasswordFields } from './use-new-password-fields';

export function useChangePasswordForm(onDone: () => void) {
    const request = useChangePasswordRequest(onDone);
    const [current, setCurrentValue] = useState('');
    const [attempted, setAttempted] = useState(false);
    const fields = useNewPasswordFields(attempted);

    const setCurrent = (value: string) => {
        request.clearError();
        setCurrentValue(value);
    };

    const submit = () => {
        setAttempted(true);
        if (current.length === 0 || !fields.valid) {
            return;
        }
        if (request.isSending() || !requireOnline()) {
            return;
        }
        request.save({ currentPassword: current, newPassword: fields.newPassword });
    };

    return {
        current: {
            value: current,
            onChangeText: setCurrent,
            error: currentPasswordError({
                wrongPassword: request.wrongPassword,
                missing: attempted && current.length === 0,
            }),
        },
        password: fields.password,
        confirm: fields.confirm,
        strong: fields.strong,
        serverError: request.serverError,
        isPending: request.isPending,
        submit,
    };
}
