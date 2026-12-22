import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui/text';

type RoundStatsHiddenProps = {
    round: number;
    onShow: () => void;
};

export function RoundStatsHidden({ round, onShow }: RoundStatsHiddenProps) {
    return (
        <View className="min-h-10 flex-row items-center justify-between gap-2.5">
            <Text className="text-caption text-text-muted flex-1">
                {`Round ${round} stats hidden · Score blind is on`}
            </Text>
            <Pressable
                role="button"
                aria-label={`Show Round ${round} stats`}
                hitSlop={{ top: 4, bottom: 4, left: 8, right: 8 }}
                onPress={onShow}
                className="min-h-10 justify-center active:opacity-70"
            >
                <Text className="text-body-sm text-primary font-semibold">
                    Show
                </Text>
            </Pressable>
        </View>
    );
}
