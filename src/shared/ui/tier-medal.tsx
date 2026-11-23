import { useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';

import { TierBeginner } from '@/shared/assets/svg/tier-beginner';
import { TierChallenger } from '@/shared/assets/svg/tier-challenger';
import { TierChampion } from '@/shared/assets/svg/tier-champion';
import { TierContender } from '@/shared/assets/svg/tier-contender';
import { TierHallOfFamer } from '@/shared/assets/svg/tier-hall-of-famer';
import { TierProspect } from '@/shared/assets/svg/tier-prospect';
import type { SvgAsset } from '@/shared/assets/svg/types';
import { cn } from '@/shared/lib/class-names/cn';
import { Progress } from '@/shared/ui/progress';
import { Text } from '@/shared/ui/text';

const MEDALS = {
    Beginner: TierBeginner,
    Prospect: TierProspect,
    Contender: TierContender,
    Challenger: TierChallenger,
    Champion: TierChampion,
    'Hall of Famer': TierHallOfFamer,
} satisfies Record<string, SvgAsset>;

type TierName = keyof typeof MEDALS;

const TIER_NAMES = Object.keys(MEDALS) as TierName[];

const FIT_MAX_SIZE = 56;

type TierMedalProps = {
    tier: TierName;
    size?: number;
    className?: string;
};

function TierMedal({ tier, size, className }: TierMedalProps) {
    const [fitWidth, setFitWidth] = useState(0);
    const Medal = MEDALS[tier];
    const box = size ?? Math.min(fitWidth, FIT_MAX_SIZE);

    return (
        <View
            className={cn(
                'items-center gap-1.5',
                size === undefined && 'min-w-0 flex-1',
                className,
            )}
            onLayout={
                size === undefined
                    ? (event: LayoutChangeEvent) =>
                          setFitWidth(event.nativeEvent.layout.width)
                    : undefined
            }
        >
            <View
                className="items-center justify-center"
                style={{ width: box, height: box }}
            >
                {box > 0 ? <Medal width={box} height={box} /> : null}
            </View>
            <Text className="text-micro text-ink text-center font-semibold">
                {tier}
            </Text>
        </View>
    );
}

type XpBarProps = {
    value: number;
    label: string;
    remaining: string;
    className?: string;
};

function XpBar({ value, label, remaining, className }: XpBarProps) {
    return (
        <View className={cn('gap-1.5', className)}>
            <View className="flex-row justify-between gap-3">
                <Text className="text-body-sm text-text-muted shrink">
                    {label}
                </Text>
                <Text className="text-body-sm text-ink shrink-0 font-bold">
                    {remaining}
                </Text>
            </View>
            <Progress value={value} aria-label={label} />
        </View>
    );
}

export type { TierMedalProps, TierName, XpBarProps };
export { TIER_NAMES, TierMedal, XpBar };
