import type {
    ControllerRenderProps,
    FieldPath,
    FieldValues,
} from 'react-hook-form';

import { toTextInputProps } from '@/shared/ui/form';

export function toFieldProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>(field: ControllerRenderProps<TFieldValues, TName>) {
    const { ref: _ref, ...props } = toTextInputProps(field);

    return props;
}
