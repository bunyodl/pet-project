import { View } from 'react-native';

import { AuthBackHeader } from '@/widgets/auth-back-header';
import { SocialSignInGroup, useSocialProviders } from '@/widgets/social-sign-in';

import { useAppleSignIn } from '@/features/auth-apple';
import { useGoogleSignIn } from '@/features/auth-google';
import { SignUpForm } from '@/features/auth-sign-up';

import { routes } from '@/shared/config/routes';
import { watchAuthScreen } from '@/shared/lib/session/auth-request';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useRedirectTo } from '../model/hooks/use-redirect-to';
import { HaveAccountLink } from './have-account-link';
import { LabeledDivider } from './labeled-divider';
import { SignUpIntro } from './sign-up-intro';

export function SignUpPage() {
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
                <AuthBackHeader fallbackHref={routes.welcome} right={<HaveAccountLink />} />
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
