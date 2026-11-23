import { zodResolver } from '@hookform/resolvers/zod';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Form, FormField } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';
import { applyServerFieldErrors } from '@/shared/utils/apply-server-field-errors';

import { useAfterSignUp } from '../model/hooks/use-after-sign-up';
import { useSignUpMutation } from '../model/hooks/use-sign-up-mutation';
import {
    type SignUpFormData,
    signUpFormSchema,
} from '../model/schemas/sign-up-form.schema';
import { ConsentRow } from './consent-row';
import { EmailTakenLink } from './email-taken-link';
import { PasswordStrength } from './password-strength';
import { toFieldProps } from './to-field-props';

export function SignUpForm({ redirectTo }: { redirectTo: string }) {
    const signUp = useSignUpMutation();
    const sending = useRef(false);
    const afterSignUp = useAfterSignUp(redirectTo);
    const form = useForm<SignUpFormData>({
        resolver: zodResolver(signUpFormSchema),
        defaultValues: { name: '', email: '', password: '', agreed: false },
        shouldFocusError: false,
    });
    const agreed = form.watch('agreed');
    const password = form.watch('password');
    const bannerMessage = signUp.error?.field ? null : signUp.error?.message;

    const submit = form.handleSubmit(data => {
        if (sending.current || !requireOnline()) return;
        sending.current = true;

        signUp.mutate(
            { data },
            {
                onSuccess: afterSignUp,
                onError: error => {
                    sending.current = false;
                    if (error.field) {
                        applyServerFieldErrors(form, {
                            [error.field]: [error.message],
                        });
                    }
                },
            },
        );
    });

    return (
        <Form {...form}>
            <View className="gap-6">
                <View className="gap-4.5">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field, fieldState }) => (
                            <TextField
                                label="Name"
                                autoComplete="name"
                                textContentType="name"
                                autoCapitalize="words"
                                error={fieldState.error?.message}
                                {...toFieldProps(field)}
                            />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field, fieldState }) => (
                            <View>
                                <TextField
                                    label="Email"
                                    autoComplete="email"
                                    textContentType="emailAddress"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    error={fieldState.error?.message}
                                    {...toFieldProps(field)}
                                />
                                {signUp.error?.emailTaken ? (
                                    <EmailTakenLink redirectTo={redirectTo} />
                                ) : null}
                            </View>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field, fieldState }) => (
                            <View className="gap-2">
                                <TextField
                                    label="Password"
                                    password
                                    autoComplete="new-password"
                                    textContentType="newPassword"
                                    returnKeyType="go"
                                    onSubmitEditing={() => void submit()}
                                    error={fieldState.error?.message}
                                    {...toFieldProps(field)}
                                />
                                <PasswordStrength password={password} />
                            </View>
                        )}
                    />
                    <ConsentRow
                        agreed={agreed}
                        onAgreedChange={value => form.setValue('agreed', value)}
                    />
                </View>
                {bannerMessage ? (
                    <Banner variant="error" message={bannerMessage} />
                ) : null}
                <Button
                    size="cta"
                    loading={signUp.isPending}
                    disabled={!agreed}
                    onPress={() => void submit()}
                >
                    Create Account
                </Button>
            </View>
        </Form>
    );
}
