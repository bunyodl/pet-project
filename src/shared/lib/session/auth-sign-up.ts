import { authPost } from '@/shared/lib/session/auth-request';
import type { CallOptions, SessionUser } from '@/shared/lib/session/auth-types';
import { withoutToken } from '@/shared/lib/session/without-token';

interface SignUpData {
    token?: string | null;
    user: SessionUser;
}

export async function signUpWithEmail(
    input: {
        name: string;
        username: string;
        email: string;
        password: string;
        image?: string;
    },
    options?: CallOptions,
) {
    return withoutToken(
        await authPost<SignUpData>('/sign-up/email', input, options),
    );
}
