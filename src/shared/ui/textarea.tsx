import type * as React from 'react';
import { TextInput } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

type TextareaProps = React.ComponentProps<typeof TextInput> & {
    className?: string;
    'aria-invalid'?: boolean;
    disabled?: boolean;
};

function Textarea({
    className,
    'aria-invalid': invalid,
    disabled,
    editable,
    ...props
}: TextareaProps) {
    return (
        <TextInput
            multiline
            textAlignVertical="top"
            editable={disabled ? false : editable}
            placeholderTextColorClassName="accent-muted-foreground"
            selectionColorClassName="accent-primary"
            className={cn(
                'border-input text-foreground min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base font-normal shadow-xs',
                invalid
                    ? 'border-destructive focus:border-destructive'
                    : 'focus:border-ring',
                disabled && 'opacity-50',
                className,
            )}
            {...props}
        />
    );
}

export type { TextareaProps };
export { Textarea };
