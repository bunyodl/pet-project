import type { SwitchGroupConfig } from '@/features/notification-settings/config/notification-groups';
import { NotificationSwitchRow } from '@/features/notification-settings/ui/notification-switch-row';

import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import { SettingsGroup } from '@/shared/ui/settings-group';

interface NotificationSwitchGroupProps {
    group: SwitchGroupConfig;
    settings: NotificationSettings;
    disabled: boolean;
    onChange: (patch: Partial<NotificationSettings>) => void;
}

export function NotificationSwitchGroup({
    group,
    settings,
    disabled,
    onChange,
}: NotificationSwitchGroupProps) {
    return (
        <SettingsGroup title={group.title}>
            {group.rows.map(row => (
                <NotificationSwitchRow
                    key={row.key}
                    label={row.label}
                    description={row.description}
                    checked={settings[row.key]}
                    disabled={disabled}
                    onChange={checked => onChange({ [row.key]: checked })}
                />
            ))}
        </SettingsGroup>
    );
}
