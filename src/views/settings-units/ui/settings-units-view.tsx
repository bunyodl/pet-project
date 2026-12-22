import { ScrollView, View } from 'react-native';

import { UnitOptions } from '@/views/settings-units/ui/unit-options';
import { UnitsHeader } from '@/views/settings-units/ui/units-header';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function SettingsUnitsView() {
    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
                    <UnitsHeader />
                    <UnitOptions />
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
