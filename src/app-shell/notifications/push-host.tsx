import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { PushSettingsHost } from './push-settings-host';

export function PushHost() {
    return (
        <FeatureGate name="pushNotifications">
            <PushSettingsHost />
        </FeatureGate>
    );
}
