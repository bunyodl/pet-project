import type {
    ApiSession,
    ListedSession,
    SessionList,
} from '@/features/security-settings/api/contracts/security.contract';
import { SESSIONS_FAILED_MESSAGE } from '@/features/security-settings/config/security-messages';

import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authRequest } from '@/shared/lib/session/auth-request';
import type { AuthClientError } from '@/shared/lib/session/auth-types';

function failure(error: AuthClientError) {
    return new Error(getAuthErrorMessage(error, SESSIONS_FAILED_MESSAGE));
}

function withoutCurrentToken(session: ApiSession, currentId: string): ListedSession {
    if (session.id !== currentId) {
        return session;
    }
    const { token: _token, ...rest } = session;
    return rest;
}

export async function listSessions(): Promise<SessionList> {
    const [list, current] = await Promise.all([
        authRequest<ApiSession[]>('/list-sessions'),
        authRequest<{ session: { id: string } } | null>('/get-session'),
    ]);
    if (list.error) {
        throw failure(list.error);
    }
    if (current.error) {
        throw failure(current.error);
    }
    const currentId = current.data?.session.id;
    if (currentId === undefined) {
        throw new Error(SESSIONS_FAILED_MESSAGE);
    }
    return {
        sessions: list.data.map(session => withoutCurrentToken(session, currentId)),
        currentId,
    };
}
