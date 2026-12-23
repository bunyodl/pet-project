import type { ReactNode } from 'react';
import { View } from 'react-native';

import { SocialSignInGroup, useSocialProviders } from '@/widgets/social-sign-in';

import { useAppleSignIn } from '@/features/auth-apple';
import { useGoogleSignIn } from '@/features/auth-google';
import { SignUpForm } from '@/features/auth-sign-up';

import { watchAuthScreen } from '@/shared/lib/session/auth-request';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useRedirectTo } from './model/hooks/use-redirect-to';
import { LabeledDivider } from './ui/labeled-divider';
import { SignUpIntro } from './ui/sign-up-intro';

export function SignUpPage({ header }: { header: ReactNode }) {
    const redirectTo = useRedirectTo();
    const hasSocial = useSocialProviders().length > 0;
    const onApple = useAppleSignIn(redirectTo);
    const onGoogle = useGoogleSignIn(redirectTo);

    return (
        <ScreenEnter>
            <KeyboardAwareScrollView
                className="bg-background"
                contentContainerClassName="pb-safe-offset-10"
            >
                {header}
                <View ref={watchAuthScreen} className="gap-6 px-6 pt-7">
                    <SignUpIntro />
                    {hasSocial ? (
                        <>
                            <SocialSignInGroup
                                labelPrefix="Continue with"
                                onApple={onApple}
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
