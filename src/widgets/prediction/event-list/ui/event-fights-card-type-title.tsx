import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

interface EventFightsCardTypeTitleProps {
    cardType: string;
}

// Web draws the title as a single, always-active tab.
export function EventFightsCardTypeTitle({
    cardType,
}: EventFightsCardTypeTitleProps) {
    return (
        <View className="border-line-1 flex-row items-center justify-between border-b">
            <View className="border-secondary border-b-2 pb-2">
                <Text className="text-secondary text-sm font-semibold">
                    {cardType}
                </Text>
            </View>
        </View>
    );
}
