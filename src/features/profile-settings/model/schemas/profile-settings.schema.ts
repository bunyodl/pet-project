import { z } from 'zod';

import { usernameSchema } from '@/shared/schemas/username.schema';

import {
    ALLOWED_AVATAR_FORMATS_ERROR_MESSAGE,
    isAllowedAvatarFile,
    MAX_AVATAR_SIZE_BYTES,
} from '../../lib/is-allowed-avatar-file';
import type { PickedAvatar } from '../../types/picked-avatar.type';

export const NAME_MAX_LENGTH = 50;
export const CITY_MAX_LENGTH = 60;
export const BIO_MAX_LENGTH = 160;

function isPickedAvatar(value: unknown): value is PickedAvatar {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const candidate = value as Record<string, unknown>;
    return (
        typeof candidate.uri === 'string' &&
        typeof candidate.name === 'string' &&
        typeof candidate.type === 'string' &&
        typeof candidate.size === 'number'
    );
}

export const profileSettingsSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, 'Display name is required')
        .max(
            NAME_MAX_LENGTH,
            `Display name must be ${NAME_MAX_LENGTH} characters or fewer`,
        ),
    username: usernameSchema,
    city: z.string().trim().max(CITY_MAX_LENGTH),
    bio: z.string().max(BIO_MAX_LENGTH),
    avatar: z
        .custom<PickedAvatar>(isPickedAvatar, {
            message: 'Please upload a valid file',
        })
        .nullable()
        .optional()
        .refine(file => !file || file.size <= MAX_AVATAR_SIZE_BYTES, {
            message: 'Profile picture must be 5MB or less',
        })
        .refine(file => !file || isAllowedAvatarFile(file), {
            message: ALLOWED_AVATAR_FORMATS_ERROR_MESSAGE,
        }),
});

export type ProfileSettingsFormData = z.infer<typeof profileSettingsSchema>;
