import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';

export function applyServerFieldErrors<TFieldValues extends FieldValues>(
    form: UseFormReturn<TFieldValues>,
    errors: Partial<Record<keyof TFieldValues, string[]>> | undefined,
): void {
    if (!errors) {
        return;
    }

    for (const [field, messages] of Object.entries(errors)) {
        if (messages && messages.length > 0) {
            form.setError(field as Path<TFieldValues>, {
                type: 'server',
                message: messages[0],
            });
        }
    }
}
