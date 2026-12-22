import type {
    ApiSession,
    SessionList,
} from '@/features/security-settings/api/contracts/security.contract';
import { SESSIONS_FAILED_MESSAGE } from '@/features/security-settings/config/security-messages';

import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authRequest } from '@/shared/lib/session/auth-request';

export async function listSessions(): Promise<SessionList> {
    const [list, current] = await Promise.all([
        authRequest<ApiSession[]>('/list-sessions'),
        authRequest<{ session: { id: string } } | null>('/get-session'),
    ]);
    if (list.error) {
        throw new Error(
            getAuthErrorMessage(list.error, SESSIONS_FAILED_MESSAGE),
        );
    }
    return {
        sessions: list.data,
        currentId: current.data?.session.id ?? null,
    };
}
