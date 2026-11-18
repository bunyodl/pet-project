import { useMemo } from 'react';

import {
    type PasswordRule,
    passwordRules,
} from '@/shared/schemas/password.schema';

export interface PasswordValidationResult {
    rule: PasswordRule;
    isValid: boolean;
}

export interface UsePasswordValidationResult {
    results: PasswordValidationResult[];
    allRulesValid: boolean;
}

export function usePasswordValidation(
    password: string,
): UsePasswordValidationResult {
    const results = useMemo(() => {
        return passwordRules.map(rule => ({
            rule,
            isValid: rule.validate(password),
        }));
    }, [password]);

    const allRulesValid = useMemo(() => {
        return results.every(result => result.isValid);
    }, [results]);

    return {
        results,
        allRulesValid,
    };
}
