import { View } from 'react-native';

import { useLeaveOfflineDataSettings } from '@/views/settings-offline-data/model/hooks/use-leave-offline-data-settings';

import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function OfflineDataHeader() {
    const leave = useLeaveOfflineDataSettings();

    return (
        <View className="gap-2">
            <ScreenHeader backLabel="Settings" onBack={leave} />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Offline Data
            </Text>
        </View>
    );
}
