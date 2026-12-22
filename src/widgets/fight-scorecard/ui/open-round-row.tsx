import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

type OpenRoundRowProps = {
    round: number;
    onScore: () => void;
};

export function OpenRoundRow({ round, onScore }: OpenRoundRowProps) {
    return (
        <View className="border-primary bg-primary-wash min-h-16 flex-row items-center justify-between gap-3 rounded-lg border-2 px-3 py-2">
            <View>
                <Text className="text-body-sm text-ink font-semibold">
                    {`Round ${round}`}
                </Text>
                <Text className="text-caption text-text-muted">Just ended</Text>
            </View>
            <Button size="sm" shape="default" onPress={onScore}>
                {`Score Round ${round}`}
            </Button>
        </View>
    );
}
