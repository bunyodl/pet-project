import { useState } from 'react';

import { usePasswordValidation } from '@/shared/hooks/use-password-validation';

import { PASSWORDS_DIFFER_MESSAGE } from '../../config/security-messages';

export function useNewPasswordFields(attempted: boolean) {
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const { results, allRulesValid } = usePasswordValidation(password);
    const needs = `Use ${results
        .filter(result => !result.isValid)
        .map(result => result.rule.label)
        .join(', ')
        .toLowerCase()}`;
    const matches = confirm === password;

    return {
        newPassword: password,
        valid: allRulesValid && matches,
        strong: allRulesValid,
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
    };
}
