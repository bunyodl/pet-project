import { View } from 'react-native';

import { useLeaveSettings } from '@/views/settings/model/hooks/use-leave-settings';

import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function SettingsHeader() {
    const leave = useLeaveSettings();

    return (
        <View className="gap-2">
            <ScreenHeader backLabel="Profile" onBack={leave} />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Settings
            </Text>
        </View>
    );
}
