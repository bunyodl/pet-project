import { zodResolver } from '@hookform/resolvers/zod';
import type { ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useLeaveAuthFlow } from '@/entities/user';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { toTextInputProps } from '@/shared/ui/form';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { TextField } from '@/shared/ui/text-field';

import { useSignInMutation } from '../model/hooks/use-sign-in-mutation';
import { useSignInReturnTo } from '../model/hooks/use-sign-in-return-to';
import {
    type SignInFormData,
    signInFormSchema,
} from '../model/schemas/sign-in-form.schema';
import { SignInHeading } from './sign-in-heading';
import { SignInPasswordField } from './sign-in-password-field';

type SignInFormProps = { socialSignIn?: ReactNode };

export function SignInForm({ socialSignIn }: SignInFormProps) {
    const returnTo = useSignInReturnTo();
    const leave = useLeaveAuthFlow();
    const online = useIsOnline();
    const signIn = useSignInMutation();
    const form = useForm<SignInFormData>({
        resolver: zodResolver(signInFormSchema),
        defaultValues: { identifier: '', password: '' },
        shouldFocusError: false,
    });

    const submit = form.handleSubmit(data => {
        if (signIn.isPending || !requireOnline()) return;

        signIn.mutate(
            { data },
            {
                onSuccess: () => leave(returnTo),
                onError: () => form.setValue('password', ''),
            },
        );
    });

    return (
        <View className="flex-1 gap-6">
            <SignInHeading />

            {signIn.isError ? (
                <Banner
                    variant="error"
                    message={signIn.error.message}
                    className="rounded-lg p-3.5"
                />
            ) : null}

            <View className="gap-4.5">
                <Controller
                    control={form.control}
                    name="identifier"
                    render={({ field, fieldState }) => (
                        <TextField
                            label="Email"
                            containerClassName="gap-2"
                            labelClassName="leading-[1.21]"
                            error={fieldState.error?.message}
                            invalid={signIn.isError}
                            keyboardType="email-address"
                            autoComplete="email"
                            textContentType="emailAddress"
                            autoCapitalize="none"
                            autoCorrect={false}
                            returnKeyType="next"
                            submitBehavior="submit"
                            onSubmitEditing={() => form.setFocus('password')}
                            {...toTextInputProps(field)}
                        />
                    )}
                />
                <Controller
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                        <SignInPasswordField
                            error={fieldState.error?.message}
                            invalid={signIn.isError}
                            onSubmitEditing={() => void submit()}
                            {...toTextInputProps(field)}
                        />
                    )}
                />
            </View>

            {online ? (
                <Button
                    size="cta"
                    loading={signIn.isPending}
                    onPress={() => void submit()}
                >
                    Sign In
                </Button>
            ) : (
                <OfflineDisabledButton label="Sign In · needs a connection" />
            )}

            {socialSignIn}
        </View>
    );
}
