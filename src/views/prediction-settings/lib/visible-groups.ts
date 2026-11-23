import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import {
    SETTINGS_GROUPS,
    type SettingsGroupConfig,
} from '../config/settings-groups';

export function visibleGroups(): SettingsGroupConfig[] {
    return SETTINGS_GROUPS.filter(group =>
        group.anyFlag.some(isFeatureEnabled),
    );
}
