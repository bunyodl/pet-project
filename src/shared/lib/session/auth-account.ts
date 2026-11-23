import { authPost, authRequest } from '@/shared/lib/session/auth-request';
import type { LinkedAccount } from '@/shared/lib/session/auth-types';

export function updateUser(input: {
    name?: string;
    username?: string;
    image?: string;
}) {
    return authPost<{ status: boolean }>('/update-user', input);
}

export function isUsernameAvailable(input: { username: string }) {
    return authPost<{ available: boolean }>('/is-username-available', input);
}

export function listAccounts() {
    return authRequest<LinkedAccount[]>('/list-accounts');
}
