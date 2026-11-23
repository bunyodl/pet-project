import { Link } from 'expo-router';
import { View } from 'react-native';

import { useWelcomeRedirect } from '@/views/onboarding/model/hooks/use-welcome-redirect';
import { GuestLink } from '@/views/onboarding/ui/welcome/guest-link';
import { MemberSignInLink } from '@/views/onboarding/ui/welcome/member-sign-in-link';
import { OrDivider } from '@/views/onboarding/ui/welcome/or-divider';

import {
    SocialSignInGroup,
    useSocialProviders,
} from '@/widgets/social-sign-in';

import { useGoogleSignIn } from '@/features/auth-google';

import { withRedirect } from '@/shared/lib/urls/with-redirect';
import { Button } from '@/shared/ui/button';

export function WelcomeSheet() {
    const redirect = useWelcomeRedirect();
    const providers = useSocialProviders();
    const signInWithGoogle = useGoogleSignIn(redirect);

    return (
        <View className="bg-background gap-2.5 rounded-t-[28px] px-5 pt-7 pb-10">
            {providers.length > 0 && (
                <>
                    <SocialSignInGroup
                        labelPrefix="Continue with"
                        providers={providers}
                        onGoogle={signInWithGoogle}
                    />
                    <OrDivider />
                </>
            )}
            <Link href={withRedirect('/sign-up', redirect)} asChild>
                <Button size="cta">Sign Up with Email</Button>
            </Link>
            <MemberSignInLink redirect={redirect} />
            <GuestLink />
        </View>
    );
}
