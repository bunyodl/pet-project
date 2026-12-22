import { authPost } from '@/shared/lib/session/auth-request';

export function revokeSession(token: string) {
    return authPost<{ status: boolean }>('/revoke-session', { token });
}
