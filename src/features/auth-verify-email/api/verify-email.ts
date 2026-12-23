import { authRequest } from '@/shared/lib/session/auth-request';
import type { SessionUser } from '@/shared/lib/session/auth-types';

const VERIFY_FAILED_MESSAGE = 'The confirmation link was not accepted.';

export async function verifyEmail(token: string): Promise<{ name: string | null }> {
    const result = await authRequest<{
        user?: SessionUser;
        status?: boolean;
    }>(`/verify-email?token=${encodeURIComponent(token)}`, {
        session: { kind: 'detached', cookie: null },
    }).catch(() => null);

    if (result === null || result.error || result.data?.status === false) {
        throw new Error(VERIFY_FAILED_MESSAGE);
    }
    return { name: result.data?.user?.name ?? null };
}
