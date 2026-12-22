import { PasswordRow } from '@/views/settings-security/ui/password-row';
import { TwoFactorRow } from '@/views/settings-security/ui/two-factor-row';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { SettingsGroup } from '@/shared/ui/settings-group';

export function SignInGroup() {
    const rows = [<PasswordRow key="password" />];
    if (isFeatureEnabled('twoFactor')) {
        rows.push(<TwoFactorRow key="two-factor" />);
    }

    return <SettingsGroup title="Sign-in">{rows}</SettingsGroup>;
}
