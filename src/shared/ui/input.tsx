import type * as React from 'react';
import { TextInput } from 'react-native';

import { cn } from '@/shared/utils/cn';

type InputProps = React.ComponentProps<typeof TextInput> & {
    className?: string;
    'aria-invalid'?: boolean;
    disabled?: boolean;
};

// `text-[16px]` is `text-base` without its 24px line height: a line height on
// a single-line TextInput can push the text off centre.
function Input({
    className,
    'aria-invalid': invalid,
    disabled,
    editable,
    ...props
}: InputProps) {
    return (
        <TextInput
            editable={disabled ? false : editable}
            placeholderTextColorClassName="accent-muted-foreground"
            selectionColorClassName="accent-primary"
            className={cn(
                'border-input text-foreground h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-[16px] font-normal shadow-xs',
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

export type { InputProps };
export { Input };
