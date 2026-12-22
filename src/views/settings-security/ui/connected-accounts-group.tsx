import { RowValue } from '@/views/settings-security/ui/row-value';
import { SectionError } from '@/views/settings-security/ui/section-error';
import { SecurityRow } from '@/views/settings-security/ui/security-row';
import { SkeletonRow } from '@/views/settings-security/ui/skeleton-row';

import {
    ACCOUNTS_FAILED_MESSAGE,
    useConnectedAccounts,
} from '@/features/security-settings';

import { SettingsGroup } from '@/shared/ui/settings-group';

export function ConnectedAccountsGroup() {
    const { data: accounts, isError, refetch } = useConnectedAccounts();

    return (
        <SettingsGroup title="Connected Accounts">
            {accounts ? (
                accounts.map(account => (
                    <SecurityRow
                        key={account.id}
                        label={account.name}
                        description={
                            account.signedUpWith
                                ? `Signed up with ${account.name}`
                                : undefined
                        }
                        trailing={<RowValue label="Connected" />}
                    />
                ))
            ) : isError ? (
                <SectionError
                    message={ACCOUNTS_FAILED_MESSAGE}
                    onRetry={() => void refetch()}
                />
            ) : (
                <SkeletonRow />
            )}
        </SettingsGroup>
    );
}
