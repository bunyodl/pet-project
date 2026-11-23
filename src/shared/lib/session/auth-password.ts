import { authPost } from '@/shared/lib/session/auth-request';
import type { CallOptions, SessionUser } from '@/shared/lib/session/auth-types';

export function requestPasswordReset(
    input: { email: string; redirectTo: string },
    options?: CallOptions,
) {
    return authPost<{ status: boolean }>(
        '/request-password-reset',
        input,
        options,
    );
}

export function changePassword(input: {
    currentPassword: string;
    newPassword: string;
    revokeOtherSessions?: boolean;
}) {
    return authPost<{ user: SessionUser }>('/change-password', input);
}
