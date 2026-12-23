import { type ComponentRef, useRef } from 'react';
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
    blind,
    splitStatus,
    onRetrySplit,
    lockAt,
    locked,
    now,
    canPredict,
    onPredict,
}: FightWhoYouGotProps) {
    const lockLabel = formatLockLabel({ lockAt, now, locked });
    const predictRef = useRef<ComponentRef<typeof View>>(null);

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
                {lockLabel === null ? null : (
                    <Text className="text-caption text-text-muted">{lockLabel}</Text>
                )}
            </View>
            <FightSplitBlock
                fighterNames={fighterNames}
                split={split}
                blind={blind}
                status={splitStatus}
                onRetry={onRetrySplit}
                locked={locked}
            />
            {canPredict ? (
                <Button ref={predictRef} onPress={() => onPredict?.(predictRef)}>
                    Predict Now
                </Button>
            ) : null}
        </Card>
    );
}
