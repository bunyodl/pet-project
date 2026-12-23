import { View } from 'react-native';

import { FightWhoYouGot } from '@/widgets/fight-who-you-got';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { getPredictionLockDate, isPickingClosed } from '@/entities/prediction';

import { useFeature } from '@/shared/hooks/use-feature';
import { getLastName } from '@/shared/lib/strings/get-last-name';

import { buildSplit } from '../../lib/build-split';
import { findEventFight } from '../../lib/find-event-fight';
import { isSplitBlind } from '../../lib/is-split-blind';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function WhoYouGotSection({ data }: { data: FightScreenData }) {
    const { enabled } = useFeature('predictions');
    const predictSheet = usePredictSheet();
    const { settings } = usePredictionSettings();
    const { fight, event, phase, now, stats } = data;

    if (!enabled || event?.predictionsEnabled === false) {
        return null;
    }

    const lockDate = event ? getPredictionLockDate(event) : null;
    const lockAt = lockDate?.getTime() ?? null;
    const eventFight = findEventFight(event, fight.id);
    const locked =
        event !== undefined &&
        (eventFight === undefined || isPickingClosed({ event, fight: eventFight, now }));
    const canPredict = event !== undefined && !locked && phase === 'before';
    const blind = isSplitBlind({
        blindPick: settings.blindPick,
        canPredict,
        picked: data.userPick !== undefined,
    });

    return (
        <View className="mx-4 mt-5">
            <FightWhoYouGot
                fighterNames={[
                    getLastName(fight.fighter1.fullName ?? 'TBA'),
                    getLastName(fight.fighter2.fullName ?? 'TBA'),
                ]}
                blind={blind}
                split={
                    blind
                        ? null
                        : buildSplit({ summary: stats.summary, leftFighterId: fight.fighter1.id })
                }
                splitStatus={stats.status}
                onRetrySplit={stats.retry}
                lockAt={lockAt}
                locked={locked}
                now={now}
                canPredict={canPredict}
                onPredict={opener => predictSheet.open({ fightId: fight.id, opener })}
            />
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
        </View>
    );
}
