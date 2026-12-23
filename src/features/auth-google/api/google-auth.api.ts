import { authPost } from '@/shared/lib/session/auth-request';
import type { AuthResult, CallOptions, SessionUser } from '@/shared/lib/session/auth-types';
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

interface GoogleIdTokenBody {
    provider: 'google';
    idToken: { token: string };
}

function googleIdTokenBody(idToken: string): GoogleIdTokenBody {
    return { provider: 'google', idToken: { token: idToken } };
}

export async function signInWithGoogleIdToken(
    idToken: string,
    options?: CallOptions,
): Promise<AuthResult<Omit<GoogleSignInData, 'token'>>> {
    return withoutToken(
        await authPost<GoogleSignInData>('/sign-in/social', googleIdTokenBody(idToken), options),
    );
}

export function linkGoogleIdToken(idToken: string): Promise<AuthResult<GoogleLinkData>> {
    return authPost<GoogleLinkData>('/link-social', googleIdTokenBody(idToken));
}
