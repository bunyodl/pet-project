import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocalSearchParams } from 'expo-router';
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

import { useSignInMutation } from '../model/hooks/use-sign-in-mutation';
import {
    type SignInFormData,
    signInFormSchema,
} from '../model/schemas/sign-in-form.schema';

interface SignInFormProps {
    /** Other sign-in methods (Google), shown above the email form. */
    socialSignIn?: ReactNode;
}

export function SignInForm({ socialSignIn }: SignInFormProps) {
    const params = useLocalSearchParams<{
        [AUTH_REDIRECT_QUERY_PARAM]?: string | string[];
    }>();
    const redirectParam = params[AUTH_REDIRECT_QUERY_PARAM];
    const leave = useLeaveAuthFlow();
    const [submitError, setSubmitError] = useState<string | null>(null);
    const signIn = useSignInMutation();

    const form = useForm<SignInFormData>({
        resolver: zodResolver(signInFormSchema),
        defaultValues: { identifier: '', password: '' },
        // Tapping Sign in on an empty form shows the messages, not the keyboard.
        shouldFocusError: false,
    });

    const onSubmit = (data: SignInFormData) => {
        setSubmitError(null);
        if (signIn.isPending || !requireOnline()) return;

        // Per-call callbacks are dropped when the screen is already gone.
        signIn.mutate(
            { data },
            {
                onSuccess: () =>
                    leave(
                        getSafeRedirectPath(
                            (Array.isArray(redirectParam)
                                ? redirectParam[0]
                                : redirectParam) ?? null,
                        ),
                    ),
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
                        Welcome Back!
                    </Typography>
                    <Typography as="p" className="text-dust">
                        Please sign in
                    </Typography>
                </View>

                {socialSignIn}

                <FormField
                    control={form.control}
                    name="identifier"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelInput
                                    label="E-mail or username"
                                    autoComplete="username"
                                    textContentType="username"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    spellCheck={false}
                                    returnKeyType="next"
                                    // Keeps the keyboard open for the next field.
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
                                    autoComplete="current-password"
                                    textContentType="password"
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

                <View className="flex-row justify-end">
                    <Link href="/forgot-password" replace asChild>
                        <Button
                            variant="link"
                            className="h-auto p-0"
                            textClassName="text-secondary tracking-[0.28px]"
                        >
                            Forgot Password
                        </Button>
                    </Link>
                </View>

                {submitError ? (
                    <Text
                        role="alert"
                        className="text-destructive text-sm leading-[20px]"
                    >
                        {submitError}
                    </Text>
                ) : null}

                <Button
                    size="2xl"
                    shape="greyball"
                    disabled={signIn.isPending}
                    onPress={() => void submit()}
                >
                    {signIn.isPending ? 'Signing in...' : 'Sign in'}
                </Button>

                <View className="flex-row flex-wrap items-center justify-center">
                    <Text className="text-secondary text-sm leading-[20px] font-normal tracking-[0.28px]">
                        Don't have an account?{' '}
                    </Text>
                    <Link href="/sign-up" replace asChild>
                        <Button
                            variant="link"
                            className="h-auto p-0"
                            textClassName="font-semibold"
                        >
                            Sign Up
                        </Button>
                    </Link>
                </View>
            </View>
        </Form>
    );
}
