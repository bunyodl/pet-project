import { authPost } from '@/shared/lib/session/auth-request';

export function revokeOtherSessions() {
    return authPost<{ status: boolean }>('/revoke-other-sessions', {});
}
