import { type ComponentRef, useRef } from 'react';
import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Text } from '@/shared/ui/text';

interface OpenRoundRowProps {
    round: number;
    onScore: (opener: FocusTarget) => void;
}

export function OpenRoundRow({ round, onScore }: OpenRoundRowProps) {
    const scoreRef = useRef<ComponentRef<typeof View>>(null);

    return (
        <View className="border-primary bg-primary-wash min-h-16 flex-row items-center justify-between gap-3 rounded-lg border-2 px-3 py-2">
            <View>
                <Text className="text-body-sm text-ink font-semibold">{`Round ${round}`}</Text>
                <Text className="text-caption text-text-muted">Just ended</Text>
            </View>
            <Button ref={scoreRef} size="sm" shape="default" onPress={() => onScore(scoreRef)}>
                {`Score Round ${round}`}
            </Button>
        </View>
    );
}
