import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { FanSplit } from '@/shared/ui/fan-split';
import { Pill } from '@/shared/ui/pill';
import { Skeleton } from '@/shared/ui/skeleton';
import { Text } from '@/shared/ui/text';

import type { FightSplit, FightSplitStatus } from '../types/fight-who-you-got-props.type';
import { FightSplitBlind } from './fight-split-blind';

interface FightSplitBlockProps {
    fighterNames: readonly [string, string];
    split: FightSplit | null;
    blind: boolean;
    status: FightSplitStatus;
    onRetry: () => void;
    locked: boolean;
}

export function FightSplitBlock({
    fighterNames,
    split,
    blind,
    status,
    onRetry,
    locked,
}: FightSplitBlockProps) {
    if (blind) {
        return <FightSplitBlind />;
    }

    if (status === 'error') {
        return (
            <Banner
                variant="error"
                message="We couldn't load the fan picks. Try again."
                action={
                    <Pill size="sm" variant="outline" onPress={onRetry}>
                        Try Again
                    </Pill>
                }
            />
        );
    }

    if (status === 'pending') {
        return <Skeleton aria-busy className="h-16 w-full" />;
    }

    if (!split) {
        return locked ? null : (
            <Text className="text-body-sm text-text-secondary">
                Be the first to pick this bout.
            </Text>
        );
    }

    const [leftName, rightName] = fighterNames;
    const picks = split.totalPicks === 1 ? '1 pick' : `${split.totalPicks} picks`;

    return (
        <View className="gap-1.5">
            <View className="flex-row justify-between">
                <Text className="text-micro text-text-muted shrink font-semibold">{leftName}</Text>
                <Text className="text-micro text-text-muted shrink text-right font-semibold">
                    {rightName}
                </Text>
            </View>
            <FanSplit
                leftPercent={split.leftPercent}
                rightPercent={split.rightPercent}
                rightTone="soft"
                label={picks}
            />
        </View>
    );
}
