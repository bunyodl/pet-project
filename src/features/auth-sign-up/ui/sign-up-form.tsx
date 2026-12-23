import { View } from 'react-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Form } from '@/shared/ui/form';

import { useSignUpForm } from '../model/hooks/use-sign-up-form';
import { SignUpFields } from './sign-up-fields';

export function SignUpForm({ redirectTo }: { redirectTo: string }) {
    const { form, signUp, sending, send } = useSignUpForm(redirectTo);
    const agreed = form.watch('agreed');
    const password = form.watch('password');
    const bannerMessage = signUp.error?.field ? null : signUp.error?.message;

    const submit = form.handleSubmit(data => {
        if (sending.current || !requireOnline()) {
            return;
        }
        send(data);
    });

    return (
        <Form {...form}>
            <View className="gap-6">
                <SignUpFields
                    control={form.control}
                    redirectTo={redirectTo}
                    emailTaken={Boolean(signUp.error?.emailTaken)}
                    password={password}
                    agreed={agreed}
                    onAgreedChange={value => form.setValue('agreed', value)}
                    onSubmit={() => void submit()}
                />
                {bannerMessage ? <Banner variant="error" message={bannerMessage} /> : null}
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
