import { View } from 'react-native';

import { useOfflineDataSize } from '../model/hooks/use-offline-data-size';
import { ClearOfflineDataButton } from './clear-offline-data-button';
import { KeepPagesSwitch } from './keep-pages-switch';
import { OfflineDataSummary } from './offline-data-summary';

export function OfflineDataPanel() {
    const { data: size } = useOfflineDataSize();

    return (
        <View className="bg-background border-divider overflow-hidden rounded-xl border">
            <OfflineDataSummary size={size} />
            <View className="border-divider border-t">
                <KeepPagesSwitch />
            </View>
            <View className="border-divider border-t">
                <ClearOfflineDataButton totalBytes={size?.totalBytes ?? 0} />
            </View>
        </View>
    );
}
