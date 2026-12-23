import type { ReactNode } from 'react';
import { Controller } from 'react-hook-form';
import { View } from 'react-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { watchAuthScreen } from '@/shared/lib/session/auth-request';
import { Banner } from '@/shared/ui/banner';
import { toTextInputProps } from '@/shared/ui/form';

import { useSignInForm } from '../model/hooks/use-sign-in-form';
import { SignInEmailField } from './sign-in-email-field';
import { SignInHeading } from './sign-in-heading';
import { SignInPasswordField } from './sign-in-password-field';
import { SignInSubmitButton } from './sign-in-submit-button';

interface SignInFormProps {
    socialSignIn?: ReactNode;
}

export function SignInForm({ socialSignIn }: SignInFormProps) {
    const { form, signIn, send } = useSignInForm();

    const submit = form.handleSubmit(data => {
        if (signIn.isPending || !requireOnline()) {
            return;
        }
        send(data);
    });

    return (
        <View ref={watchAuthScreen} className="flex-1 gap-6">
            <SignInHeading />

            {signIn.isError ? <Banner variant="error" message={signIn.error.message} /> : null}

            <View className="gap-4.5">
                <Controller
                    control={form.control}
                    name="identifier"
                    render={({ field, fieldState }) => (
                        <SignInEmailField
                            error={fieldState.error?.message}
                            invalid={signIn.isError}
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

            <SignInSubmitButton loading={signIn.isPending} onPress={() => void submit()} />

            {socialSignIn}
        </View>
    );
}
