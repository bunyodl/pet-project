import CircleAlert from 'lucide-react-native/icons/circle-alert';
import * as React from 'react';
import { TextInput, View } from 'react-native';

import { MAX_FONT_SIZE_MULTIPLIER } from '@/shared/config/accessibility';
import { OTP_BOXES, OTP_LENGTH } from '@/shared/config/kit/otp-input';
import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface OTPInputProps {
    value: string;
    onChangeText: (value: string) => void;
    error?: string;
    autoFocus?: boolean;
    className?: string;
}

// One invisible field on top of the boxes takes typing, paste and autofill.
function OTPInput({ value, onChangeText, error, autoFocus, className }: OTPInputProps) {
    const [focused, setFocused] = React.useState(false);
    const invalid = error !== undefined;

    const handleChange = (text: string) => {
        onChangeText(text.replace(/\D/g, '').slice(0, OTP_LENGTH));
    };

    return (
        <View className={cn('gap-3', className)}>
            <View className="relative flex-row items-center gap-2">
                {OTP_BOXES.map((id, index) => {
                    const active = focused && !invalid && index === value.length;
                    return (
                        <React.Fragment key={id}>
                            {index === 3 ? <View className="bg-border h-0.5 w-2.5" /> : null}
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
                    autoComplete="off"
                    caretHidden
                    selectionColorClassName="accent-primary"
                    className="absolute inset-0 opacity-0"
                />
            </View>
            {invalid ? (
                <View className="flex-row items-center gap-1.5">
                    <Icon as={CircleAlert} className="text-loss size-4" stroke="regular" />
                    <Text role="alert" className="text-body-sm text-loss flex-1">
                        {error}
                    </Text>
                </View>
            ) : null}
        </View>
    );
}

export type { OTPInputProps };
export { OTPInput };
