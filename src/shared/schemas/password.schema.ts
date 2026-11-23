import { z } from 'zod';

const PASSWORD_PATTERN_UPPERCASE = /[A-Z]/;
const PASSWORD_PATTERN_LETTER = /[a-zA-Z]/;
const PASSWORD_PATTERN_DIGIT = /\d/;
const PASSWORD_PATTERN_SYMBOL = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;
const MIN_PASSWORD_LENGTH = 8;
const LONG_PASSWORD_LENGTH = 12;

export interface PasswordRule {
    id: string;
    label: string;
    validate: (password: string) => boolean;
}

function hasLetterAndDigit(password: string) {
    return (
        PASSWORD_PATTERN_LETTER.test(password) &&
        PASSWORD_PATTERN_DIGIT.test(password)
    );
}

export const passwordRules: PasswordRule[] = [
    {
        id: 'length',
        label: 'At least 8 characters',
        validate: password => password.length >= MIN_PASSWORD_LENGTH,
    },
    {
        id: 'letter-and-number',
        label: 'One letter and one number',
        validate: hasLetterAndDigit,
    },
];

export const uppercaseRule: PasswordRule = {
    id: 'uppercase',
    label: 'One uppercase letter (stronger)',
    validate: password => PASSWORD_PATTERN_UPPERCASE.test(password),
};

export const longOrSymbolRule: PasswordRule = {
    id: 'long-or-symbol',
    label: 'At least 12 characters or a symbol',
    validate: password =>
        password.length >= LONG_PASSWORD_LENGTH ||
        PASSWORD_PATTERN_SYMBOL.test(password),
};

export const passwordSchema = z
    .string()
    .min(1, 'Password is required')
    .min(MIN_PASSWORD_LENGTH, 'Password must be at least 8 characters')
    .refine(hasLetterAndDigit, {
        message: 'Password must contain at least one letter and one number',
    });
