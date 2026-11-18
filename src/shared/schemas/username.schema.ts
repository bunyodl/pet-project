import { z } from 'zod';

// Mirrors the API's username plugin rules (3-20 chars, letters, digits, underscores).
export const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/;

export const usernameSchema = z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be 20 characters or fewer')
    .regex(
        USERNAME_PATTERN,
        'Username can only contain letters, numbers, and underscores',
    );
