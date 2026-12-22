import { ScrollView, View } from 'react-native';

import { OfflineDataHeader } from '@/views/settings-offline-data/ui/offline-data-header';

import { OfflineDataPanel } from '@/features/offline-data';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function SettingsOfflineDataView() {
    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
                    <OfflineDataHeader />
                    <OfflineDataPanel />
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
