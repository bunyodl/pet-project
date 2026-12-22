import { authPost } from '@/shared/lib/session/auth-request';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { withoutToken } from '@/shared/lib/session/without-token';

interface GoogleSignInData {
    token?: string;
    user?: SessionUser;
    redirect: boolean;
    url?: string;
}

interface GoogleLinkData {
    redirect: boolean;
    status?: boolean;
    url?: string;
}

function googleIdTokenBody(idToken: string) {
    return { provider: 'google', idToken: { token: idToken } };
}

export async function signInWithGoogleIdToken(idToken: string) {
    return withoutToken(
        await authPost<GoogleSignInData>(
            '/sign-in/social',
            googleIdTokenBody(idToken),
        ),
    );
}

export function linkGoogleIdToken(idToken: string) {
    return authPost<GoogleLinkData>('/link-social', googleIdTokenBody(idToken));
}
