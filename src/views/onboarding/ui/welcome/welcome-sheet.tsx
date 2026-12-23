import { Link } from 'expo-router';
import { View } from 'react-native';

import { useWelcomeRedirect } from '@/views/onboarding/model/hooks/use-welcome-redirect';
import { GuestLink } from '@/views/onboarding/ui/welcome/guest-link';
import { MemberSignInLink } from '@/views/onboarding/ui/welcome/member-sign-in-link';
import { OrDivider } from '@/views/onboarding/ui/welcome/or-divider';

import { SocialSignInGroup, useSocialProviders } from '@/widgets/social-sign-in';

import { useAppleSignIn } from '@/features/auth-apple';
import { useGoogleSignIn } from '@/features/auth-google';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { watchAuthScreen } from '@/shared/lib/session/auth-request';
import { Button } from '@/shared/ui/button';

export function WelcomeSheet() {
    const redirect = useWelcomeRedirect();
    const providers = useSocialProviders();
    const signInWithApple = useAppleSignIn(redirect);
    const signInWithGoogle = useGoogleSignIn(redirect);

    return (
        <View
            ref={watchAuthScreen}
            className="bg-background gap-2.5 rounded-t-[28px] px-5 pt-7 pb-10"
        >
            {providers.length > 0 && (
                <>
                    <SocialSignInGroup
                        labelPrefix="Continue with"
                        providers={providers}
                        onApple={signInWithApple}
                        onGoogle={signInWithGoogle}
                    />
                    <OrDivider />
                </>
            )}
            <FeatureGate name="signUp">
                <Link href={routes.signUp(redirect)} asChild>
                    <Button size="cta">Sign Up with Email</Button>
                </Link>
            </FeatureGate>
            <MemberSignInLink redirect={redirect} />
            <GuestLink />
        </View>
    );
}
