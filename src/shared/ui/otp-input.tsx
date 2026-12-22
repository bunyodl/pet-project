import * as React from 'react';
import { TextInput, View } from 'react-native';

import { MAX_FONT_SIZE_MULTIPLIER } from '@/shared/config/accessibility';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

const LENGTH = 6;
const BOXES = ['a', 'b', 'c', 'd', 'e', 'f'];

type OTPInputProps = {
    value: string;
    onChangeText: (value: string) => void;
    onComplete?: (code: string) => void;
    error?: string;
    autoFocus?: boolean;
    className?: string;
};

// One invisible field on top of the boxes takes typing, paste and autofill.
function OTPInput({
    value,
    onChangeText,
    onComplete,
    error,
    autoFocus,
    className,
}: OTPInputProps) {
    const [focused, setFocused] = React.useState(false);
    const invalid = error !== undefined;

    const handleChange = (text: string) => {
        const code = text.replace(/\D/g, '').slice(0, LENGTH);
        onChangeText(code);
        if (code.length === LENGTH) {
            onComplete?.(code);
        }
    };

    return (
        <View className={cn('gap-1.5', className)}>
            <View className="relative flex-row items-center gap-2">
                {BOXES.map((id, index) => {
                    const active =
                        focused && !invalid && index === value.length;
                    return (
                        <React.Fragment key={id}>
                            {index === 3 ? (
                                <View className="bg-border h-0.5 w-2.5" />
                            ) : null}
                            <View
                                aria-hidden
                                className={cn(
                                    'bg-background border-border h-14.5 flex-1 items-center justify-center rounded-md border',
                                    active && 'border-primary border-2',
                                    invalid && 'border-loss border-2',
                                )}
                            >
                                <Text className="font-display text-foreground text-number-split">
                                    {value[index] ?? ''}
                                </Text>
                            </View>
                        </React.Fragment>
                    );
                })}
                <TextInput
                    maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                    value={value}
                    onChangeText={handleChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    autoFocus={autoFocus}
                    aria-label="6-digit code"
                    aria-invalid={invalid}
                    inputMode="numeric"
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    autoComplete="sms-otp"
                    caretHidden
                    selectionColorClassName="accent-primary"
                    className="absolute inset-0 opacity-0"
                />
            </View>
            {invalid ? (
                <Text role="alert" className="text-caption text-loss">
                    {error}
                </Text>
            ) : null}
        </View>
    );
}

export type { OTPInputProps };
export { OTPInput };
