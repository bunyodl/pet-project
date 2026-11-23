import { View } from 'react-native';

import { KEY_CHIPS } from '@/views/two-factor/key/config/key-chips';

import { Text } from '@/shared/ui/text';

export function KeyChips() {
    return (
        <View className="flex-row gap-2">
            {KEY_CHIPS.map(chip => (
                <View
                    key={chip}
                    className="bg-surface rounded-pill h-7 justify-center px-2.5"
                >
                    <Text className="text-caption text-text-muted">{chip}</Text>
                </View>
            ))}
        </View>
    );
}
