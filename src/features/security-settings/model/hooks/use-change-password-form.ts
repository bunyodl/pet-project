import { useRef, useState } from 'react';

import {
    CURRENT_REQUIRED_MESSAGE,
    PASSWORD_FAILED_MESSAGE,
    PASSWORD_UPDATED_MESSAGE,
    PASSWORDS_DIFFER_MESSAGE,
    WRONG_PASSWORD_MESSAGE,
} from '@/features/security-settings/config/security-messages';
import { WrongPasswordError } from '@/features/security-settings/lib/wrong-password-error';
import { useUpdatePasswordSettingsMutation } from '@/features/security-settings/model/hooks/use-update-password-settings-mutation';

import { extractApiErrorMessage } from '@/shared/api/extract-api-error';
import { usePasswordValidation } from '@/shared/hooks/use-password-validation';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

export function useChangePasswordForm(onDone: () => void) {
    const mutation = useUpdatePasswordSettingsMutation();
    const sending = useRef(false);
    const [current, setCurrentValue] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [attempted, setAttempted] = useState(false);

    const { results, allRulesValid } = usePasswordValidation(password);
    const needs = `Needs: ${results
        .filter(result => !result.isValid)
        .map(result => result.rule.label)
        .join(', ')}`;
    const matches = confirm === password;
    const wrongPassword = mutation.error instanceof WrongPasswordError;

    const setCurrent = (value: string) => {
        if (mutation.isError) {
            mutation.reset();
        }
        setCurrentValue(value);
    };

    const submit = () => {
        setAttempted(true);
        if (current.length === 0 || !allRulesValid || !matches) {
            return;
        }
        if (sending.current || !requireOnline()) {
            return;
        }
        sending.current = true;
        mutation.mutate(
            { currentPassword: current, newPassword: password },
            {
                onSuccess: () => {
                    showToast({ message: PASSWORD_UPDATED_MESSAGE });
                    onDone();
                },
                onSettled: () => {
                    sending.current = false;
                },
            },
        );
    };

    return {
        current: {
            value: current,
            onChangeText: setCurrent,
            error: wrongPassword
                ? WRONG_PASSWORD_MESSAGE
                : attempted && current.length === 0
                  ? CURRENT_REQUIRED_MESSAGE
                  : undefined,
        },
        password: {
            value: password,
            onChangeText: setPassword,
            error: attempted && !allRulesValid ? needs : undefined,
            help: password.length > 0 && !allRulesValid ? needs : undefined,
        },
        confirm: {
            value: confirm,
            onChangeText: setConfirm,
            error:
                (attempted || confirm.length > 0) && !matches
                    ? PASSWORDS_DIFFER_MESSAGE
                    : undefined,
        },
        strong: allRulesValid,
        serverError:
            mutation.error && !wrongPassword
                ? extractApiErrorMessage(mutation.error, PASSWORD_FAILED_MESSAGE)
                : null,
        isPending: mutation.isPending,
        submit,
    };
}
