import { RowAction } from '@/views/settings-security/ui/row-action';
import { SecurityRow } from '@/views/settings-security/ui/security-row';

import { useSendVerificationEmail } from '@/features/security-settings';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { SettingsGroup } from '@/shared/ui/settings-group';

interface AccountGroupProps {
    email: string;
    verified: boolean;
}

export function AccountGroup({ email, verified }: AccountGroupProps) {
    const online = useIsOnline();
    const { send } = useSendVerificationEmail();

    return (
        <SettingsGroup title="Account">
            <SecurityRow
                label="Email"
                description={`${email} · ${verified ? 'Verified' : 'Not verified'}`}
                trailing={
                    verified ? undefined : (
                        <RowAction
                            label="Verify"
                            accessibilityLabel="Verify email"
                            onPress={() => send(email)}
                        />
                    )
                }
                offline={!verified && !online}
            />
        </SettingsGroup>
    );
}
