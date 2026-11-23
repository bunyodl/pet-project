import {
    SocialSignInGroup,
    useSocialProviders,
} from '@/widgets/social-sign-in';

import { useGoogleSignIn } from '@/features/auth-google';

import { OrDivider } from './or-divider';

export function SocialSignIn({ returnTo }: { returnTo: string }) {
    const providers = useSocialProviders();
    const signInWithGoogle = useGoogleSignIn(returnTo);

    if (providers.length === 0) return null;

    return (
        <>
            <OrDivider />
            <SocialSignInGroup
                labelPrefix="Sign in with"
                providers={providers}
                onGoogle={signInWithGoogle}
            />
        </>
    );
}
