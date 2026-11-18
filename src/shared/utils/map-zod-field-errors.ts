import type { z } from 'zod';

import { exists } from '@/shared/utils/exists';

/**
 * Maps a ZodError into a record of field names to their error messages.
 *
 * @param error - The ZodError to map.
 * @param includeFields - Optional allow-list of fields to include; when omitted, every field is mapped.
 * @returns A partial record keyed by field name with an array of messages per field.
 */
export function mapZodFieldErrors<TField extends string>(
    error: z.ZodError,
    includeFields?: readonly TField[],
): Partial<Record<TField, string[]>> {
    const fieldErrors: Partial<Record<TField, string[]>> = {};

    for (const issue of error.issues) {
        const field = issue.path[0] as TField | undefined;

        if (!exists(field)) continue;
        if (typeof field !== 'string') continue;
        if (includeFields && !includeFields.includes(field)) continue;

        const messages = fieldErrors[field] ?? [];
        messages.push(issue.message);
        fieldErrors[field] = messages;
    }

    return fieldErrors;
}
