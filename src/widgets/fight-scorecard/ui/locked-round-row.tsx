import { Lock } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type LockedRoundRowProps = {
    round: number;
    caption: string;
};

export function LockedRoundRow({ round, caption }: LockedRoundRowProps) {
    return (
        <View
            accessible
            aria-label={`Round ${round}: ${caption}`}
            className="border-border min-h-16 flex-row items-center gap-3 rounded-lg border border-dashed px-3.5 py-2"
        >
            <Icon as={Lock} className="text-text-disabled size-4.5" />
            <View className="flex-1">
                <Text className="text-body-sm text-text-muted font-semibold">
                    {`Round ${round}`}
                </Text>
                <Text className="text-caption text-text-disabled">
                    {caption}
                </Text>
            </View>
        </View>
    );
}
