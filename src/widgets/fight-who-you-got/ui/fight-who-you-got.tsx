import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

import { formatLockLabel } from '../lib/format-lock-label';
import type { FightWhoYouGotProps } from '../types/fight-who-you-got-props.type';
import { FightSplitBlock } from './fight-split-block';

export function FightWhoYouGot({
    fighterNames,
    split,
    splitStatus,
    onRetrySplit,
    lockAt,
    now,
    canPredict,
    onPredict,
}: FightWhoYouGotProps) {
    return (
        <Card
            role="region"
            aria-label="Who you got"
            className="greyball-border gap-3.5 rounded-none p-4.5"
        >
            <View className="flex-row items-center justify-between">
                <Text role="heading" className="text-card-title font-semibold">
                    Who You Got?
                </Text>
                {lockAt === null ? null : (
                    <Text className="text-caption text-text-muted">
                        {formatLockLabel(lockAt, now)}
                    </Text>
                )}
            </View>
            <FightSplitBlock
                fighterNames={fighterNames}
                split={split}
                status={splitStatus}
                onRetry={onRetrySplit}
            />
            {canPredict ? (
                <Button onPress={onPredict}>Predict Now</Button>
            ) : null}
        </Card>
    );
}
