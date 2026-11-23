import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';

import { ResetLinkRejectedError } from '@/entities/user';

import { routes } from '@/shared/config/routes';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { usePasswordValidation } from '@/shared/hooks/use-password-validation';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { TextField } from '@/shared/ui/text-field';
import { Typography } from '@/shared/ui/typography-comp';

import { useResetPasswordMutation } from '../model/hooks/use-reset-password-mutation';
import { StrongPasswordNote } from './strong-password-note';

type ResetPasswordFormProps = {
    token: string;
    email?: string;
};

const SAVE_LABEL = 'Save New Password';
const MISMATCH_MESSAGE = 'Passwords don’t match yet.';

export function ResetPasswordForm({ token, email }: ResetPasswordFormProps) {
    const router = useRouter();
    const online = useIsOnline();
    const resetPassword = useResetPasswordMutation();
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [attempted, setAttempted] = useState(false);

    const { results, allRulesValid } = usePasswordValidation(password);
    const missing = results
        .filter(result => !result.isValid)
        .map(result => result.rule.label)
        .join(', ');
    const matches = confirm === password;

    const submit = () => {
        setAttempted(true);
        if (!allRulesValid || !matches || resetPassword.isPending) return;
        if (!requireOnline()) return;

        resetPassword.mutate(
            { newPassword: password, token },
            {
                onSuccess: () => router.replace(routes.resetPasswordDone),
                onError: error => {
                    if (error instanceof ResetLinkRejectedError) {
                        router.setParams({ token: undefined });
                    }
                },
            },
        );
    };

    const serverError =
        resetPassword.isError &&
        !(resetPassword.error instanceof ResetLinkRejectedError)
            ? resetPassword.error.message
            : null;

    return (
        <View className="flex-1">
            <KeyboardAwareScrollView contentContainerClassName="gap-5.5 px-6 pt-7 pb-6">
                <View className="gap-2">
                    <Typography variant="title" as="h1">
                        Set a New Password
                    </Typography>
                    <Typography
                        variant="body-lg"
                        className="text-text-secondary"
                    >
                        {email ? `For ${email}. ` : ''}Pick something you
                        haven’t used here before.
                    </Typography>
                </View>
                {serverError ? (
                    <Banner variant="error" message={serverError} />
                ) : null}
                <View className="gap-2">
                    <TextField
                        label="New password"
                        password
                        value={password}
                        onChangeText={setPassword}
                        error={
                            attempted && !allRulesValid
                                ? `Needs: ${missing}`
                                : undefined
                        }
                        help={
                            password.length > 0 && !allRulesValid
                                ? `Needs: ${missing}`
                                : undefined
                        }
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="next"
                    />
                    {allRulesValid ? <StrongPasswordNote /> : null}
                </View>
                <TextField
                    label="Confirm new password"
                    password
                    value={confirm}
                    onChangeText={setConfirm}
                    error={
                        confirm.length > 0 && !matches
                            ? MISMATCH_MESSAGE
                            : undefined
                    }
                    autoComplete="new-password"
                    textContentType="newPassword"
                    returnKeyType="done"
                    onSubmitEditing={submit}
                />
            </KeyboardAwareScrollView>
            <KeyboardStickyView>
                <View className="px-6 pb-10">
                    {online ? (
                        <Button
                            size="cta"
                            loading={resetPassword.isPending}
                            onPress={submit}
                        >
                            {SAVE_LABEL}
                        </Button>
                    ) : (
                        <OfflineDisabledButton label={SAVE_LABEL} />
                    )}
                </View>
            </KeyboardStickyView>
        </View>
    );
}
