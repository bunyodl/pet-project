import { View } from 'react-native';

import { useLeaveUnitsSettings } from '@/views/settings-units/model/hooks/use-leave-units-settings';

import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function UnitsHeader() {
    const leave = useLeaveUnitsSettings();

    return (
        <View className="gap-2">
            <ScreenHeader backLabel="Settings" onBack={leave} />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Units
            </Text>
        </View>
    );
}
