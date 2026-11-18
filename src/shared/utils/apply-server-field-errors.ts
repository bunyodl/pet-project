import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

/**
 * Applies server-side field errors returned by an action onto a react-hook-form instance.
 * Only the first message per field is surfaced, tagged with the `server` error type.
 *
 * @param form - The react-hook-form instance to set errors on.
 * @param errors - A partial record keyed by field name with an array of messages per field.
 */
export function applyServerFieldErrors<TFieldValues extends FieldValues>(
    form: UseFormReturn<TFieldValues>,
    errors: Partial<Record<keyof TFieldValues, string[]>> | undefined,
): void {
    if (!errors) return;

    for (const [field, messages] of Object.entries(errors)) {
        if (messages && messages.length > 0) {
            form.setError(field as Path<TFieldValues>, {
                type: 'server',
                message: messages[0],
            });
        }
    }
}
