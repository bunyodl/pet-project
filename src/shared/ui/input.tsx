import * as React from 'react';
import { TextInput } from 'react-native';

import { MAX_FONT_SIZE_MULTIPLIER } from '@/shared/config/accessibility';
import { cn } from '@/shared/lib/class-names/cn';

const CLIP_AUTOFILL_FILL_TO_RADIUS = 'overflow-hidden';

type InputProps = React.ComponentProps<typeof TextInput> & {
    className?: string;
    'aria-invalid'?: boolean;
    disabled?: boolean;
};

// A 1 px border grows to 2 px on focus or error: the side padding gives the
// pixel back so the text does not move. The line height stays near 1 because
// a tall one can push the text off centre in a single-line TextInput.
function Input({
    className,
    'aria-invalid': invalid,
    disabled,
    editable,
    onFocus,
    onBlur,
    ...props
}: InputProps) {
    const [focused, setFocused] = React.useState(false);
    const thick = focused || invalid;

    return (
        <TextInput
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            editable={disabled ? false : editable}
            placeholderTextColorClassName="accent-text-muted"
            selectionColorClassName="accent-primary"
            onFocus={event => {
                setFocused(true);
                onFocus?.(event);
            }}
            onBlur={event => {
                setFocused(false);
                onBlur?.(event);
            }}
            className={cn(
                'web:outline-none bg-background text-foreground border-border text-body-lg h-13 w-full min-w-0 rounded-lg border px-4 leading-[1.2] font-normal',
                CLIP_AUTOFILL_FILL_TO_RADIUS,
                thick && 'border-2 px-[15px]',
                focused && 'border-primary',
                invalid && 'border-loss',
                disabled && 'opacity-50',
                className,
            )}
            {...props}
        />
    );
}

export type { InputProps };
export { Input };
