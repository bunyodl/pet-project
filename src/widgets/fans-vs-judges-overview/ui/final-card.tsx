import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

import type { FinalCardModel } from '../types/round-card.type';
import { DarkSplitBar } from './dark-split-bar';
import { SideTags } from './side-tags';

export function FinalCard({
    fans,
    leftTags,
    rightTags,
    drawLines,
    note,
}: FinalCardModel) {
    const { leftPercent, rightPercent } = fans;

    return (
        <Card variant="dark" aria-label="Final" className="mt-1 gap-2.5">
            <View className="flex-row items-start gap-2">
                <View className="flex-1 items-start gap-1.5">
                    <Text
                        className={cn(
                            'font-display text-number-lg text-on-dark',
                            rightPercent > leftPercent && 'text-on-dark-muted',
                        )}
                    >
                        {`${leftPercent}%`}
                    </Text>
                    <SideTags tags={leftTags} tone="dark" />
                </View>
                <View className="items-center gap-0.75">
                    <Text className="text-body-sm text-on-dark font-bold">
                        Winner
                    </Text>
                    <Text className="text-micro text-on-dark-muted text-center">
                        {drawLines.join('\n')}
                    </Text>
                </View>
                <View className="flex-1 items-end gap-1.5">
                    <Text
                        className={cn(
                            'font-display text-number-lg text-on-dark',
                            leftPercent > rightPercent && 'text-on-dark-muted',
                        )}
                    >
                        {`${rightPercent}%`}
                    </Text>
                    <SideTags tags={rightTags} tone="dark" />
                </View>
            </View>
            <DarkSplitBar {...fans} />
            <Text className="text-caption text-on-dark-muted">{note}</Text>
        </Card>
    );
}
