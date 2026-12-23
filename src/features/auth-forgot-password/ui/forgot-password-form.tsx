import { useState } from 'react';
import { View } from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { TextField } from '@/shared/ui/text-field';
import { Typography } from '@/shared/ui/typography-comp';

import { SEND_LABEL } from '../config/forgot-password-copy';
import { useForgotPasswordMutation } from '../model/hooks/use-forgot-password-mutation';
import { forgotPasswordFormSchema } from '../model/schemas/forgot-password-form.schema';

interface ForgotPasswordFormProps {
    email: string;
    onEmailChange: (email: string) => void;
    onSent: (email: string) => void;
}

export function ForgotPasswordForm({ email, onEmailChange, onSent }: ForgotPasswordFormProps) {
    const [attempted, setAttempted] = useState(false);
    const online = useIsOnline();
    const forgotPassword = useForgotPasswordMutation();

    const trimmed = email.trim();
    const check = forgotPasswordFormSchema.safeParse({ email: trimmed });
    const valid = check.success;
    const emailError = check.error?.issues[0]?.message;

    const submit = () => {
        setAttempted(true);
        if (!valid || forgotPassword.isPending || !requireOnline()) {
            return;
        }
        forgotPassword.mutate(trimmed, { onSuccess: () => onSent(trimmed) });
    };

    return (
        <View className="flex-1">
            <KeyboardAwareScrollView contentContainerClassName="gap-6 px-6 pt-7 pb-6">
                <View className="gap-2">
                    <Typography variant="title" as="h1">
                        Reset Your Password
                    </Typography>
                    <Typography variant="body-lg" className="text-text-secondary">
                        Enter the email you signed up with and we’ll send you a link to set a new
                        password.
                    </Typography>
                </View>
                {forgotPassword.isError ? (
                    <Banner variant="error" message={forgotPassword.error.message} />
                ) : null}
                <TextField
                    label="Email"
                    value={email}
                    onChangeText={onEmailChange}
                    error={attempted ? emailError : undefined}
                    keyboardType="email-address"
                    autoComplete="email"
                    textContentType="emailAddress"
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="send"
                    onSubmitEditing={submit}
                />
            </KeyboardAwareScrollView>
            <KeyboardStickyView>
                <View className="px-6 pb-10">
                    {online ? (
                        <Button size="cta" loading={forgotPassword.isPending} onPress={submit}>
                            {SEND_LABEL}
                        </Button>
                    ) : (
                        <OfflineDisabledButton label={SEND_LABEL} />
                    )}
                </View>
            </KeyboardStickyView>
        </View>
    );
}
