import { authRequest } from '@/shared/lib/session/auth-request';
import type { AuthResult, SessionData, SessionUser } from '@/shared/lib/session/auth-types';
import { endSession, getSessionCookie } from '@/shared/lib/session/session-store';

export async function getSession(): Promise<AuthResult<SessionData | null>> {
    if (!(await getSessionCookie())) {
        return { data: null, error: null };
    }

    const result = await authRequest<{
        user: SessionUser;
        session: { expiresAt: string };
    } | null>('/get-session');
    if (result.error) {
        return result;
    }
    if (!result.data) {
        await endSession();
        return { data: null, error: null };
    }
    const { user, session } = result.data;
    return {
        data: { user, session: { expiresAt: session.expiresAt } },
        error: null,
    };
}
