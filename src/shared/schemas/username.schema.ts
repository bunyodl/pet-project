import { z } from 'zod';

export const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/;

const USERNAME_MIN_LENGTH = 3;
const USERNAME_MAX_LENGTH = 20;

export const usernameSchema = z
    .string()
    .min(1, 'Add a username')
    .min(USERNAME_MIN_LENGTH, `Use at least ${USERNAME_MIN_LENGTH} characters`)
    .max(USERNAME_MAX_LENGTH, `Keep it to ${USERNAME_MAX_LENGTH} characters or fewer`)
    .regex(USERNAME_PATTERN, 'Use only letters, numbers and underscores');
