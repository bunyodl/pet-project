import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Form } from '@/shared/ui/form';

import { useSignUpForm } from '../model/hooks/use-sign-up-form';
import { ConsentRow } from './consent-row';
import { SignUpEmailField } from './sign-up-email-field';
import { SignUpNameField } from './sign-up-name-field';
import { SignUpPasswordField } from './sign-up-password-field';

export function SignUpForm({ redirectTo }: { redirectTo: string }) {
    const { form, signUp, submit } = useSignUpForm(redirectTo);
    const agreed = form.watch('agreed');
    const password = form.watch('password');
    const bannerMessage = signUp.error?.field ? null : signUp.error?.message;

    return (
        <Form {...form}>
            <View className="gap-6">
                <View className="gap-4.5">
                    <SignUpNameField control={form.control} />
                    <SignUpEmailField
                        control={form.control}
                        emailTaken={Boolean(signUp.error?.emailTaken)}
                        redirectTo={redirectTo}
                    />
                    <SignUpPasswordField
                        control={form.control}
                        password={password}
                        onSubmit={() => void submit()}
                    />
                    <ConsentRow
                        agreed={agreed}
                        onAgreedChange={value => form.setValue('agreed', value)}
                    />
                </View>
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
