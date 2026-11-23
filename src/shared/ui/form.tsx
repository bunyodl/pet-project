import { Slot } from '@rn-primitives/slot';
import * as React from 'react';
import {
    Controller,
    type ControllerProps,
    type ControllerRenderProps,
    type FieldPath,
    type FieldValues,
    FormProvider,
    useFormContext,
    useFormState,
} from 'react-hook-form';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Label, type LabelProps } from '@/shared/ui/label';
import { Text, type TextProps } from '@/shared/ui/text';

const Form = FormProvider;

type FormFieldContextValue = { name: string };
type FormItemContextValue = { id: string };

const FormFieldContext = React.createContext<FormFieldContextValue>(
    {} as FormFieldContextValue,
);
const FormItemContext = React.createContext<FormItemContextValue>(
    {} as FormItemContextValue,
);

function FormField<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
    return (
        <FormFieldContext.Provider value={{ name: props.name }}>
            <Controller {...props} />
        </FormFieldContext.Provider>
    );
}

function useFormField() {
    const fieldContext = React.useContext(FormFieldContext);
    const { id } = React.useContext(FormItemContext);
    const { getFieldState } = useFormContext();
    const formState = useFormState({ name: fieldContext.name });
    const fieldState = getFieldState(fieldContext.name, formState);

    return {
        id,
        name: fieldContext.name,
        formItemId: `${id}-form-item`,
        formMessageId: `${id}-form-item-message`,
        ...fieldState,
    };
}

function FormItem({
    className,
    ...props
}: React.ComponentProps<typeof View> & { className?: string }) {
    const id = React.useId();

    return (
        <FormItemContext.Provider value={{ id }}>
            <View className={cn('flex-col gap-2', className)} {...props} />
        </FormItemContext.Provider>
    );
}

function FormLabel({ textClassName, ...props }: LabelProps) {
    const { error } = useFormField();

    return (
        <Label
            textClassName={cn(error && 'text-destructive', textClassName)}
            {...props}
        />
    );
}

function FormControl(props: React.ComponentProps<typeof Slot>) {
    const { error, formItemId } = useFormField();

    return <Slot nativeID={formItemId} aria-invalid={!!error} {...props} />;
}

function FormMessage({ className, children, ...props }: TextProps) {
    const { error, formMessageId } = useFormField();
    const body = error ? (error.message ?? '') : children;

    if (!body) {
        return null;
    }

    return (
        <Text
            role="alert"
            nativeID={formMessageId}
            className={cn('text-destructive text-sm', className)}
            {...props}
        >
            {body}
        </Text>
    );
}

// Spreading `field` on a TextInput passes `onChange`, which gets the native
// event, not the text.
function toTextInputProps<
    TFieldValues extends FieldValues,
    TName extends FieldPath<TFieldValues>,
>(field: ControllerRenderProps<TFieldValues, TName>) {
    return {
        value: String(field.value ?? ''),
        onChangeText: field.onChange,
        onBlur: field.onBlur,
        ref: field.ref,
    };
}

export {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    toTextInputProps,
    useFormField,
};
