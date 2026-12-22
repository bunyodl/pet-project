import type { ApiLinkedAccount } from '@/features/security-settings/api/contracts/security.contract';
import { PROVIDER_NAMES } from '@/features/security-settings/config/provider-names';
import type { ConnectedAccount } from '@/features/security-settings/types/connected-account.type';

export function toConnectedAccounts(
    accounts: ApiLinkedAccount[],
): ConnectedAccount[] {
    const sorted = [...accounts].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt),
    );
    return sorted.map((account, index) => ({
        id: account.id,
        name: PROVIDER_NAMES[account.providerId] ?? account.providerId,
        signedUpWith: index === 0,
    }));
}
