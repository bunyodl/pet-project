import { View } from 'react-native';

import {
    type FightPredictionStats,
    PREDICTION_PROFILE_DEFAULTS,
    PREDICTION_TIER_CONFIG,
    useGetUserPredictionProfile,
} from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { Button } from '@/shared/ui/button';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import { buildLevelLine } from '../lib/build-level-line';
import { getFighterShare } from '../lib/get-fighter-share';
import { getLastName } from '../lib/get-last-name';

const MEDAL_HEIGHT = 60;

type PickDoneStepProps = {
    fight: FightDetailsResponse;
    stats: FightPredictionStats | undefined;
    winnerId: number;
    firstPick: boolean;
    hasNext: boolean;
    onNext: () => void;
    onDone: () => void;
};

function sideLabel(name: string, mine: boolean): string {
    return mine ? `${getLastName(name)} · you` : getLastName(name);
}

export function PickDoneStep({
    fight,
    stats,
    winnerId,
    firstPick,
    hasNext,
    onNext,
    onDone,
}: PickDoneStepProps) {
    const { data } = useGetUserPredictionProfile();
    const profile = data?.profile;
    const Medal =
        PREDICTION_TIER_CONFIG[
            profile?.tier ?? PREDICTION_PROFILE_DEFAULTS.tier
        ].Icon;
    const levelLine = buildLevelLine({
        profile,
        achievementUnlocked: firstPick && isFeatureEnabled('achievements'),
    });
    const left = getFighterShare(stats, fight.fighter1Card.id);
    const right = getFighterShare(stats, fight.fighter2Card.id);

    return (
        <>
            <View className="flex-row items-center gap-3.5">
                <Medal height={MEDAL_HEIGHT} />
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text role="heading" className="text-section font-bold">
                        {firstPick
                            ? 'First Pick Locked In!'
                            : 'Pick Locked In!'}
                    </Text>
                    {levelLine === null ? null : (
                        <Text className="text-body-sm text-text-secondary">
                            {levelLine}
                        </Text>
                    )}
                </View>
            </View>
            {stats && left !== null && right !== null ? (
                <View className="gap-1.5">
                    <View className="flex-row justify-between">
                        <Text className="text-micro text-text-muted font-semibold">
                            {sideLabel(
                                fight.fighter1Card.fullName,
                                fight.fighter1Card.id === winnerId,
                            )}
                        </Text>
                        <Text className="text-micro text-text-muted font-semibold">
                            {sideLabel(
                                fight.fighter2Card.fullName,
                                fight.fighter2Card.id === winnerId,
                            )}
                        </Text>
                    </View>
                    <FanSplit
                        leftPercent={left}
                        rightPercent={right}
                        label={`Community · ${stats.totalPredictions} ${stats.totalPredictions === 1 ? 'pick' : 'picks'}`}
                    />
                </View>
            ) : null}
            <Button
                variant="ink"
                size="cta"
                onPress={hasNext ? onNext : onDone}
            >
                {hasNext ? 'Pick the Next Bout' : 'Done'}
            </Button>
        </>
    );
}
