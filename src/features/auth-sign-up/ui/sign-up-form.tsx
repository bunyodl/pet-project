import { zodResolver } from '@hookform/resolvers/zod';
import { type Href, Link, useLocalSearchParams } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useLeaveAuthFlow } from '@/entities/user';

import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { Button } from '@/shared/ui/button';
import {
    FloatingLabelInput,
    FloatingLabelPasswordInput,
} from '@/shared/ui/floating-label-input';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
    toTextInputProps,
} from '@/shared/ui/form';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';
import { getSafeRedirectPath } from '@/shared/utils/get-safe-redirect-path';
import { withRedirect } from '@/shared/utils/with-redirect';

import { useSignUpMutation } from '../model/hooks/use-sign-up-mutation';
import { useUsernameAvailability } from '../model/hooks/use-username-availability';
import {
    type SignUpFormData,
    signUpFormSchema,
} from '../model/schemas/sign-up-form.schema';
import { UsernameAvailabilityHint } from './username-availability-hint';

interface SignUpFormProps {
    /** Other sign-in methods (Google), shown above the email form. */
    socialSignIn?: ReactNode;
}

const TERMS_LINK_TEXT =
    'text-secondary text-sm leading-[20px] font-medium underline';

function TermsSentence() {
    return (
        <View className="flex-row flex-wrap items-center justify-center">
            <Text className="text-secondary text-center text-sm leading-[20px] font-medium">
                By signing up, you agree to our{' '}
            </Text>
            <Link href="/terms" asChild>
                <Button
                    role="link"
                    variant="link"
                    className="h-auto p-0"
                    textClassName={TERMS_LINK_TEXT}
                >
                    Terms & Conditions
                </Button>
            </Link>
            <Text className="text-secondary text-center text-sm leading-[20px] font-medium">
                {' '}
                and{' '}
            </Text>
            <Link href="/privacy-policy" asChild>
                <Button
                    role="link"
                    variant="link"
                    className="h-auto p-0"
                    textClassName={TERMS_LINK_TEXT}
                >
                    Privacy Policy
                </Button>
            </Link>
            <Text className="text-secondary text-center text-sm leading-[20px] font-medium">
                .
            </Text>
        </View>
    );
}

export function SignUpForm({ socialSignIn }: SignUpFormProps) {
    const params = useLocalSearchParams<{
        [AUTH_REDIRECT_QUERY_PARAM]?: string | string[];
    }>();
    const redirectParam = params[AUTH_REDIRECT_QUERY_PARAM];
    const redirectTo = getSafeRedirectPath(
        (Array.isArray(redirectParam) ? redirectParam[0] : redirectParam) ??
            null,
    );
    const leave = useLeaveAuthFlow();
    const [submitError, setSubmitError] = useState<string | null>(null);
    const signUp = useSignUpMutation();

    const form = useForm<SignUpFormData>({
        resolver: zodResolver(signUpFormSchema),
        defaultValues: {
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        // Tapping Sign up on an empty form shows the messages, not the keyboard.
        shouldFocusError: false,
    });

    const usernameAvailability = useUsernameAvailability(
        form.watch('username'),
    );

    const onSubmit = (data: SignUpFormData) => {
        setSubmitError(null);
        if (signUp.isPending) return;

        if (usernameAvailability === 'taken') {
            form.setError('username', {
                message: 'This username is already taken',
            });
            return;
        }
        if (!requireOnline()) return;

        // Per-call callbacks are dropped when the screen is already gone.
        signUp.mutate(
            { data },
            {
                onSuccess: () => leave(redirectTo),
                onError: error => setSubmitError(error.message),
            },
        );
    };
    const submit = form.handleSubmit(onSubmit);

    return (
        <Form {...form}>
            <View className="w-full max-w-[380px] flex-col gap-6">
                <View className="flex-col gap-1">
                    <Typography as="h1" className="text-start">
                        Sign up
                    </Typography>
                    <Typography as="p" className="text-dust">
                        Please enter your details to continue
                    </Typography>
                </View>

                {socialSignIn}

                <FormField
                    control={form.control}
                    name="username"
                    render={({ field, fieldState }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelInput
                                    label="Username"
                                    autoComplete="username-new"
                                    textContentType="username"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    spellCheck={false}
                                    returnKeyType="next"
                                    // Keeps the keyboard open for the next field.
                                    submitBehavior="submit"
                                    onSubmitEditing={() =>
                                        form.setFocus('email')
                                    }
                                    {...toTextInputProps(field)}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                            <UsernameAvailabilityHint
                                status={
                                    fieldState.error
                                        ? 'idle'
                                        : usernameAvailability
                                }
                            />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelInput
                                    label="E-mail"
                                    autoComplete="email"
                                    textContentType="emailAddress"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    returnKeyType="next"
                                    submitBehavior="submit"
                                    onSubmitEditing={() =>
                                        form.setFocus('password')
                                    }
                                    {...toTextInputProps(field)}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelPasswordInput
                                    label="Password"
                                    autoComplete="new-password"
                                    textContentType="newPassword"
                                    returnKeyType="next"
                                    submitBehavior="submit"
                                    onSubmitEditing={() =>
                                        form.setFocus('confirmPassword')
                                    }
                                    {...toTextInputProps(field)}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelPasswordInput
                                    label="Confirm Password"
                                    autoComplete="new-password"
                                    textContentType="newPassword"
                                    showPasswordRequirements={false}
                                    returnKeyType="go"
                                    onSubmitEditing={() => void submit()}
                                    {...toTextInputProps(field)}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                        </FormItem>
                    )}
                />

                <TermsSentence />

                {submitError ? (
                    <Text
                        role="alert"
                        className="text-destructive text-[14px] leading-[20px]"
                    >
                        {submitError}
                    </Text>
                ) : null}

                <Button
                    size="2xl"
                    shape="greyball"
                    disabled={signUp.isPending}
                    onPress={() => void submit()}
                >
                    {signUp.isPending ? 'Signing up...' : 'Sign up'}
                </Button>

                <View className="flex-row flex-wrap items-center justify-center">
                    <Text className="text-secondary text-sm leading-[20px] font-normal tracking-[0.28px]">
                        Already have an account?{' '}
                    </Text>
                    <Link
                        href={withRedirect('/sign-in', redirectTo) as Href}
                        replace
                        asChild
                    >
                        <Button
                            variant="link"
                            className="h-auto p-0"
                            textClassName="font-semibold"
                        >
                            Sign In
                        </Button>
                    </Link>
                </View>
            </View>
        </Form>
    );
}
