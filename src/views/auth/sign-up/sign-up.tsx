import { View } from 'react-native';

import {
    SocialSignInGroup,
    useSocialProviders,
} from '@/widgets/social-sign-in';

import { useGoogleSignIn } from '@/features/auth-google';
import { SignUpForm } from '@/features/auth-sign-up';

import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useRedirectTo } from './model/hooks/use-redirect-to';
import { LabeledDivider } from './ui/labeled-divider';
import { SignUpHeader } from './ui/sign-up-header';
import { SignUpIntro } from './ui/sign-up-intro';

export function SignUpPage() {
    const redirectTo = useRedirectTo();
    const hasSocial = useSocialProviders().length > 0;
    const onGoogle = useGoogleSignIn(redirectTo);

    return (
        <ScreenEnter>
            <KeyboardAwareScrollView
                className="bg-background"
                contentContainerClassName="pb-safe-offset-10"
            >
                <SignUpHeader redirectTo={redirectTo} />
                <View className="gap-6 px-6 pt-7">
                    <SignUpIntro />
                    {hasSocial ? (
                        <>
                            <SocialSignInGroup
                                labelPrefix="Continue with"
                                onGoogle={onGoogle}
                            />
                            <LabeledDivider label="or sign up with email" />
                        </>
                    ) : null}
                    <SignUpForm redirectTo={redirectTo} />
                </View>
            </KeyboardAwareScrollView>
        </ScreenEnter>
    );
}
