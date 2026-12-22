import { PasswordRow } from '@/views/settings-security/ui/password-row';
import { TwoFactorRow } from '@/views/settings-security/ui/two-factor-row';

import { FaceIdRow, useBiometricKind } from '@/features/face-id-lock';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { SettingsGroup } from '@/shared/ui/settings-group';

export function SignInGroup() {
    const biometricKind = useBiometricKind();
    const rows = [<PasswordRow key="password" />];
    if (isFeatureEnabled('twoFactor')) {
        rows.push(<TwoFactorRow key="two-factor" />);
    }
    if (biometricKind) {
        rows.push(<FaceIdRow key="face-id" kind={biometricKind} />);
    }

    return <SettingsGroup title="Sign-in">{rows}</SettingsGroup>;
}
