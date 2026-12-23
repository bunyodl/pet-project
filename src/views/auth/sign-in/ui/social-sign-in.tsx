import { SocialSignInGroup, useSocialProviders } from '@/widgets/social-sign-in';

import { useAppleSignIn } from '@/features/auth-apple';
import { useGoogleSignIn } from '@/features/auth-google';

import { OrDivider } from './or-divider';

export function SocialSignIn({ returnTo }: { returnTo: string }) {
    const providers = useSocialProviders();
    const signInWithApple = useAppleSignIn(returnTo);
    const signInWithGoogle = useGoogleSignIn(returnTo);

    if (providers.length === 0) {
        return null;
    }

    return (
        <>
            <OrDivider />
            <SocialSignInGroup
                labelPrefix="Sign in with"
                providers={providers}
                onApple={signInWithApple}
                onGoogle={signInWithGoogle}
            />
        </>
    );
}
