import { View } from 'react-native';

import { Card } from '@/shared/ui/card';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import type { FinalCardModel } from '../types/round-card.type';
import { SideTags } from './side-tags';

export function FinalCard({
    fans,
    leftTags,
    rightTags,
    drawLines,
    note,
}: FinalCardModel) {
    return (
        <Card variant="dark" aria-label="Final" className="mt-1 gap-2.5">
            <FanSplit
                tone="dark"
                leftPercent={fans.leftPercent}
                rightPercent={fans.rightPercent}
                drawPercent={fans.drawPercent}
                label="Winner"
                note={`Grey: ${fans.drawPercent}% of fans scored it a draw`}
            />
            <View className="flex-row items-start gap-2">
                <View className="flex-1">
                    <SideTags tags={leftTags} side="left" dark />
                </View>
                <Text className="text-micro text-on-dark-muted text-center">
                    {drawLines.join('\n')}
                </Text>
                <View className="flex-1">
                    <SideTags tags={rightTags} side="right" dark />
                </View>
            </View>
            <Text className="text-caption text-on-dark-muted">{note}</Text>
        </Card>
    );
}
