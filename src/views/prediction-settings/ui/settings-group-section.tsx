import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';
import { SettingsGroup } from '@/shared/ui/settings-group';

import type { SettingsGroupConfig } from '../config/settings-groups';
import { SettingsSwitchRow } from './settings-switch-row';

type SettingsGroupSectionProps = {
    group: SettingsGroupConfig;
    settings: PredictionSettings;
    onChange: (key: keyof PredictionSettings, checked: boolean) => void;
};

export function SettingsGroupSection({
    group,
    settings,
    onChange,
}: SettingsGroupSectionProps) {
    return (
        <SettingsGroup title={group.title}>
            {group.rows.map(row => (
                <SettingsSwitchRow
                    key={row.key}
                    label={row.label}
                    description={row.description}
                    checked={settings[row.key]}
                    onCheckedChange={checked => onChange(row.key, checked)}
                />
            ))}
        </SettingsGroup>
    );
}
