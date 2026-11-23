import type { ValueOf } from '@/shared/types/utility-types';

export const UPLOAD_DESTINATIONS = {
    profile: 'profile',
} as const;

export type UploadDestination = ValueOf<typeof UPLOAD_DESTINATIONS>;

const MEGABYTE = 1024 * 1024;

export const UPLOAD_DESTINATION_MAX_SIZE_BYTES: Record<
    UploadDestination,
    number
> = {
    [UPLOAD_DESTINATIONS.profile]: 5 * MEGABYTE,
};
