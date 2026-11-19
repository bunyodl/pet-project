import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { Button } from '@/shared/ui/button';
import { FloatingLabelInput } from '@/shared/ui/floating-label-input';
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

import { useForgotPasswordMutation } from '../model/hooks/use-forgot-password-mutation';
import {
    type ForgotPasswordFormData,
    forgotPasswordFormSchema,
} from '../model/schemas/forgot-password-form.schema';

const SEND_FAILED_MESSAGE = 'Failed to send reset link. Please try again.';

function SignInLine() {
    return (
        <View className="flex-row flex-wrap items-center justify-center">
            <Text className="text-secondary text-sm leading-[20px] font-normal tracking-[0.28px]">
                Already have an account?{' '}
            </Text>
            <Link href="/sign-in" replace asChild>
                <Button
                    variant="link"
                    className="h-auto p-0"
                    textClassName="font-semibold"
                >
                    Sign In
                </Button>
            </Link>
        </View>
    );
}

export function ForgotPasswordForm() {
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const forgotPassword = useForgotPasswordMutation();

    const form = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordFormSchema),
        defaultValues: { email: '' },
        // Tapping Send link on an empty form shows the message, not the keyboard.
        shouldFocusError: false,
    });

    const onSubmit = (data: ForgotPasswordFormData) => {
        setSubmitError(null);
        setIsSuccess(false);
        if (forgotPassword.isPending || !requireOnline()) return;

        forgotPassword.mutate(
            { data },
            {
                onSuccess: () => {
                    setIsSuccess(true);
                    form.reset();
                },
                // A request that got no answer rejects with the runtime's own
                // text (a TypeError); the user reads the fallback instead.
                onError: error =>
                    setSubmitError(
                        error instanceof TypeError
                            ? SEND_FAILED_MESSAGE
                            : error.message,
                    ),
            },
        );
    };
    const submit = form.handleSubmit(onSubmit);

    if (isSuccess) {
        return (
            <View className="w-full max-w-[380px] flex-col gap-6">
                <View className="flex-col gap-1">
                    <Typography as="h1" className="text-start">
                        Recover your password
                    </Typography>
                    <Typography as="p" className="text-dust">
                        Password reset link has been sent to your email. Please
                        check your inbox.
                    </Typography>
                </View>
                <SignInLine />
            </View>
        );
    }

    return (
        <Form {...form}>
            <View className="w-full max-w-[380px] flex-col gap-6">
                <View className="flex-col gap-1">
                    <Typography as="h1" className="text-start">
                        Recover your password
                    </Typography>
                    <Typography as="p" className="text-dust">
                        Enter the email that you used when you signed up to
                        recover your password. You will receive a password reset
                        link.
                    </Typography>
                </View>

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelInput
                                    label="E-mail"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    autoComplete="off"
                                    returnKeyType="send"
                                    onSubmitEditing={() => void submit()}
                                    {...toTextInputProps(field)}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                        </FormItem>
                    )}
                />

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
                    disabled={forgotPassword.isPending}
                    onPress={() => void submit()}
                >
                    {forgotPassword.isPending ? 'Sending...' : 'Send link'}
                </Button>

                <SignInLine />
            </View>
        </Form>
    );
}
