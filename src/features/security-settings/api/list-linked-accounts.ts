import type { ApiLinkedAccount } from '@/features/security-settings/api/contracts/security.contract';
import { ACCOUNTS_FAILED_MESSAGE } from '@/features/security-settings/config/security-messages';

import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authRequest } from '@/shared/lib/session/auth-request';

export async function listLinkedAccounts(): Promise<ApiLinkedAccount[]> {
    const { data, error } =
        await authRequest<ApiLinkedAccount[]>('/list-accounts');
    if (error) {
        throw new Error(getAuthErrorMessage(error, ACCOUNTS_FAILED_MESSAGE));
    }
    return data;
}
