import { authPost } from '@/shared/lib/session/auth-request';
import type { CallOptions, SessionUser } from '@/shared/lib/session/auth-types';
import { withoutToken } from '@/shared/lib/session/without-token';

interface SignInData {
    token?: string;
    user: SessionUser;
    redirect?: boolean;
    url?: string | null;
}

async function signIn(
    path: string,
    body: Record<string, string>,
    options?: CallOptions,
) {
    return withoutToken(await authPost<SignInData>(path, body, options));
}

export const signInWith = {
    email: (
        input: { email: string; password: string },
        options?: CallOptions,
    ) => signIn('/sign-in/email', input, options),
    username: (
        input: { username: string; password: string },
        options?: CallOptions,
    ) => signIn('/sign-in/username', input, options),
};
