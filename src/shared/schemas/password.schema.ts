import { z } from 'zod';

const PASSWORD_PATTERN_UPPERCASE = /[A-Z]/;
const PASSWORD_PATTERN_LOWERCASE = /[a-z]/;
const PASSWORD_PATTERN_DIGIT = /\d/;
const PASSWORD_PATTERN_SYMBOL = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;
const MIN_PASSWORD_LENGTH = 8;

export interface PasswordRule {
    id: string;
    label: string;
    validate: (password: string) => boolean;
}

export const passwordRules: PasswordRule[] = [
    {
        id: 'uppercase',
        label: '1 uppercase letter',
        validate: password => PASSWORD_PATTERN_UPPERCASE.test(password),
    },
    {
        id: 'lowercase',
        label: '1 lowercase letter',
        validate: password => PASSWORD_PATTERN_LOWERCASE.test(password),
    },
    {
        id: 'digit',
        label: '1 digit',
        validate: password => PASSWORD_PATTERN_DIGIT.test(password),
    },
    {
        id: 'symbol',
        label: '1 symbol',
        validate: password => PASSWORD_PATTERN_SYMBOL.test(password),
    },
    {
        id: 'length',
        label: '8 characters',
        validate: password => password.length >= MIN_PASSWORD_LENGTH,
    },
];

export const passwordSchema = z
    .string()
    .min(1, 'Password is required')
    .min(MIN_PASSWORD_LENGTH, 'Password must be at least 8 characters')
    .refine(
        password => {
            return passwordRules.every(rule => rule.validate(password));
        },
        {
            message:
                'Password must contain at least one uppercase letter, one lowercase letter, one digit, and one symbol',
        },
    );
