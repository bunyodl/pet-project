import {
    TWO_FACTOR_LABEL,
    TWO_FACTOR_OFF_DESCRIPTION,
} from '@/views/settings-security/config/security-view';
import { formatCodesLeft } from '@/views/settings-security/lib/format-codes-left';
import { SecurityRow } from '@/views/settings-security/ui/security-row';

import { useTwoFactorStatus } from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { SettingsStatus } from '@/shared/ui/settings-group';

export function TwoFactorRow() {
    const online = useIsOnline();
    const { data: status } = useTwoFactorStatus();

    if (!status) {
        return <SecurityRow label={TWO_FACTOR_LABEL} />;
    }
    return status.enabled ? (
        <SecurityRow
            label={TWO_FACTOR_LABEL}
            description={formatCodesLeft(status.codesLeft)}
            trailing={<SettingsStatus tone="on" label="On" />}
            href={routes.twoFactor.manage}
            offline={!online}
        />
    ) : (
        <SecurityRow
            label={TWO_FACTOR_LABEL}
            description={TWO_FACTOR_OFF_DESCRIPTION}
            trailing={<SettingsStatus tone="action" label="Set Up" />}
            href={routes.twoFactor.start}
            offline={!online}
        />
    );
}
