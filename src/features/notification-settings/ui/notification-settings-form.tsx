import { View } from 'react-native';

import {
    GENERAL_GROUP,
    OTHER_GROUPS,
} from '@/features/notification-settings/config/notification-groups';
import { usePushSwitch } from '@/features/notification-settings/model/hooks/use-push-switch';
import { useUpdateNotificationSettings } from '@/features/notification-settings/model/hooks/use-update-notification-settings';
import { NotificationSwitchGroup } from '@/features/notification-settings/ui/notification-switch-group';
import { PushDeniedBanner } from '@/features/notification-settings/ui/push-denied-banner';
import { RemindLeadPicker } from '@/features/notification-settings/ui/remind-lead-picker';

import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

interface NotificationSettingsFormProps {
    settings: NotificationSettings;
}

export function NotificationSettingsForm({ settings }: NotificationSettingsFormProps) {
    const { mutate } = useUpdateNotificationSettings();
    const { denied, change } = usePushSwitch(push => mutate({ push }));
    const { data: user } = useGetCurrentUser();
    const groups = OTHER_GROUPS.filter(group => !group.signedInOnly || Boolean(user));

    return (
        <View className="gap-6">
            <NotificationSwitchGroup
                group={GENERAL_GROUP}
                settings={settings}
                disabled={false}
                onChange={patch => change(patch.push === true)}
            />
            {denied ? <PushDeniedBanner /> : null}
            {groups.map(group => (
                <NotificationSwitchGroup
                    key={group.title}
                    group={group}
                    settings={settings}
                    disabled={!settings.push}
                    onChange={mutate}
                />
            ))}
            <RemindLeadPicker
                minutes={settings.defaultReminderLeadMinutes}
                onChange={defaultReminderLeadMinutes => mutate({ defaultReminderLeadMinutes })}
            />
        </View>
    );
}
