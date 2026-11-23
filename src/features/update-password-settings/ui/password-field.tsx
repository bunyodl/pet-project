import type { Control, FieldPath } from 'react-hook-form';

import { FloatingLabelPasswordInput } from '@/shared/ui/floating-label-input';
import {
    FormControl,
    FormField,
    FormItem,
    FormMessage,
    toTextInputProps,
} from '@/shared/ui/form';

import type { PasswordSettingsFormData } from '../model/schemas/password-settings.schema';

interface PasswordFieldProps {
    control: Control<PasswordSettingsFormData>;
    name: FieldPath<PasswordSettingsFormData>;
    label: string;
    isCurrent?: boolean;
    showPasswordRequirements?: boolean;
    disabled: boolean;
    onNext?: () => void;
    onGo?: () => void;
}

export function PasswordField({
    control,
    name,
    label,
    isCurrent = false,
    showPasswordRequirements = false,
    disabled,
    onNext,
    onGo,
}: PasswordFieldProps) {
    return (
        <FormField
            control={control}
            name={name}
            render={({ field }) => (
                <FormItem>
                    <FormControl>
                        <FloatingLabelPasswordInput
                            label={label}
                            autoComplete={
                                isCurrent ? 'current-password' : 'new-password'
                            }
                            textContentType={
                                isCurrent ? 'password' : 'newPassword'
                            }
                            returnKeyType={onGo ? 'go' : 'next'}
                            onSubmitEditing={onGo ?? onNext}
                            submitBehavior={onGo ? 'blurAndSubmit' : 'submit'}
                            showPasswordRequirements={showPasswordRequirements}
                            disabled={disabled}
                            {...toTextInputProps(field)}
                        />
                    </FormControl>
                    <FormMessage className="px-6" />
                </FormItem>
            )}
        />
    );
}
