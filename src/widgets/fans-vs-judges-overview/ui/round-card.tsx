import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import type { RoundCardModel } from '../types/round-card.type';
import { SideTags } from './side-tags';

export function RoundCard({
    round,
    fans,
    leftTags,
    rightTags,
    caption,
    swing,
}: RoundCardModel) {
    return (
        <View
            className={cn(
                'gap-3 rounded-lg p-3.5',
                swing ? 'border-gold-border border-2' : 'border-border border',
            )}
        >
            <FanSplit
                leftPercent={fans.leftPercent}
                rightPercent={fans.rightPercent}
                drawPercent={fans.drawPercent}
                label={`Round ${round}`}
            />
            <View className="flex-row items-start gap-2">
                <View className="flex-1">
                    <SideTags tags={leftTags} tone="left" />
                </View>
                {caption ? (
                    <Text className="text-micro text-text-muted max-w-36 text-center">
                        {caption}
                    </Text>
                ) : null}
                <View className="flex-1">
                    <SideTags tags={rightTags} tone="right" />
                </View>
            </View>
        </View>
    );
}
