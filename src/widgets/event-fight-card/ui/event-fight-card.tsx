import { View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { type EventDetailsResponse, groupFightCards } from '@/entities/event';
import { isPickingClosed, useGetEventPredictionStats } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useNow } from '@/shared/hooks/use-now';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { CLOCK_STEP_MS } from '../config/card-sections';
import { getLeaderLabel } from '../lib/get-leader-label';
import { EventCancelledSection } from './event-cancelled-section';
import { EventCardSection } from './event-card-section';
import { EventNoBouts } from './event-no-bouts';

interface EventFightCardProps {
    event: EventDetailsResponse;
}

export function EventFightCard({ event }: EventFightCardProps) {
    const now = useNow(CLOCK_STEP_MS);
    const cancelled = event.status === 'cancelled';
    const upcoming = event.status !== 'finished' && !cancelled;
    const cancelledFights = cancelled ? [] : event.cancelledFights;
    const predictionsOn = isFeatureEnabled('predictions');
    const { data: stats } = useGetEventPredictionStats({
        eventSlug: event.slug,
        enabled: predictionsOn && event.predictionsEnabled && upcoming,
    });
    const predictSheet = usePredictSheet();
    const { settings } = usePredictionSettings();
    const groups = groupFightCards({ fightCards: event.fightCards });
    const canPredictFight = (fight: FightDetailsResponse) =>
        predictionsOn && !isPickingClosed({ event, fight, now });

    if (groups.length === 0 && cancelledFights.length === 0) {
        return <EventNoBouts cancelled={cancelled} />;
    }

    return (
        <View className="px-4 pb-10">
            {groups.map(group => (
                <EventCardSection
                    key={group.cardType}
                    cardType={group.cardType}
                    fights={group.fights}
                    canPredictFight={canPredictFight}
                    onPredict={(fightId, opener) => predictSheet.open({ fightId, opener })}
                    leaderOf={fight =>
                        getLeaderLabel(
                            fight,
                            stats?.fights.find(item => item.fightId === fight.id),
                        )
                    }
                    faded={cancelled}
                />
            ))}
            {cancelledFights.length > 0 ? <EventCancelledSection fights={cancelledFights} /> : null}
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
        </View>
    );
}
