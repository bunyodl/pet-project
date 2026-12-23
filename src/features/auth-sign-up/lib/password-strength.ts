import {
    longOrSymbolRule,
    type PasswordRule,
    passwordRules,
    uppercaseRule,
} from '@/shared/schemas/password.schema';

export const PASSWORD_STRENGTH_SEGMENTS = 4;

export const PASSWORD_STRENGTH_SEGMENT_KEYS = Array.from(
    { length: PASSWORD_STRENGTH_SEGMENTS },
    (_, i) => i,
);

export const PASSWORD_CHECKLIST: PasswordRule[] = [...passwordRules, uppercaseRule];

const STRENGTH_RULES: PasswordRule[] = [...passwordRules, uppercaseRule, longOrSymbolRule];

export function getPasswordStrength(password: string): number {
    return STRENGTH_RULES.filter(rule => rule.validate(password)).length;
}
