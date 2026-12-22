import { View } from 'react-native';

import type { UserEventPrediction } from '@/entities/prediction';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { Text } from '@/shared/ui/text';

import { buildBoutTag } from '../lib/build-bout-tag';
import { buildPickLine } from '../lib/build-pick-line';
import { PredictHeader } from './predict-header';

type ReadOnlyBodyProps = {
    fight: FightDetailsResponse;
    saved: UserEventPrediction | undefined;
    onClose: () => void;
};

export function ReadOnlyBody({ fight, saved, onClose }: ReadOnlyBodyProps) {
    const pickLine = saved
        ? buildPickLine(fight, {
              winnerId: saved.predictedWinnerId,
              method: saved.predictedMethod,
          })
        : null;

    return (
        <>
            <PredictHeader
                tag={buildBoutTag(fight)}
                title="Picks are locked"
                onClose={onClose}
            />
            {pickLine === null ? null : (
                <View className="bg-surface gap-0.5 rounded-lg px-3.5 py-3">
                    <Text className="text-body-sm text-text-secondary">
                        Your pick
                    </Text>
                    <Text className="text-body font-semibold">{pickLine}</Text>
                </View>
            )}
        </>
    );
}
