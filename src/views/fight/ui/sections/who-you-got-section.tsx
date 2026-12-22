import { View } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { FightWhoYouGot } from '@/widgets/fight-who-you-got';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { getPredictionLockDate } from '@/entities/prediction';

import { useFeature } from '@/shared/hooks/use-feature';

import { buildSplit } from '../../lib/build-split';
import { getLastName } from '../../lib/get-last-name';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function WhoYouGotSection({ data }: { data: FightScreenData }) {
    const { enabled } = useFeature('predictions');
    const gate = useAuthGate();
    const predictSheet = usePredictSheet();
    const { settings } = usePredictionSettings();
    const { fight, event, phase, now, stats } = data;

    if (!enabled || event?.predictionsEnabled === false) return null;

    const lockDate = event
        ? getPredictionLockDate(event.startsAt, event.time)
        : null;
    const lockAt = lockDate?.getTime() ?? null;
    const canPredict =
        event?.predictionsEnabled === true &&
        phase === 'before' &&
        (lockAt === null || now < lockAt);

    return (
        <View className="mx-4 mt-5">
            <FightWhoYouGot
                fighterNames={[
                    getLastName(fight.fighter1.fullName ?? 'TBA'),
                    getLastName(fight.fighter2.fullName ?? 'TBA'),
                ]}
                split={buildSplit({
                    summary: stats.summary,
                    leftFighterId: fight.fighter1.id,
                })}
                splitStatus={stats.status}
                onRetrySplit={stats.retry}
                lockAt={lockAt}
                now={now}
                canPredict={canPredict}
                onPredict={() =>
                    gate.guard({ kind: 'predict' }, () =>
                        predictSheet.open({ fightId: fight.id }),
                    )
                }
            />
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
            <AuthGateSheet {...gate.sheetProps} />
        </View>
    );
}
