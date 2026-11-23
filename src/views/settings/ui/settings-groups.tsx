import type { SettingsGroupConfig } from '@/views/settings/lib/build-settings-groups';

import { SettingsGroup, SettingsRow } from '@/shared/ui/settings-group';

type SettingsGroupsProps = {
    groups: SettingsGroupConfig[];
};

export function SettingsGroups({ groups }: SettingsGroupsProps) {
    return groups.map(group => (
        <SettingsGroup key={group.title} title={group.title}>
            {group.rows.map(({ key, ...row }) => (
                <SettingsRow key={key} {...row} />
            ))}
        </SettingsGroup>
    ));
}
