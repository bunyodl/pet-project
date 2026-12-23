import { View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { type EventDetailsResponse, groupFightCards } from '@/entities/event';
import { isPickingClosed, useGetEventPredictionStats } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useNow } from '@/shared/hooks/use-now';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { getLeaderLabel } from '../lib/get-leader-label';
import { EventCancelledSection } from './event-cancelled-section';
import { EventCardSection } from './event-card-section';
import { EventNoBouts } from './event-no-bouts';

const CLOCK_STEP_MS = 60_000;

interface EventFightCardProps {
    event: EventDetailsResponse;
    guardPredict: (action: () => void) => void;
}

export function EventFightCard({ event, guardPredict }: EventFightCardProps) {
    const now = useNow(CLOCK_STEP_MS);
    const upcoming = event.status !== 'finished' && event.status !== 'cancelled';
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

    if (groups.length === 0 && event.cancelledFights.length === 0) {
        return <EventNoBouts cancelled={event.status === 'cancelled'} />;
    }

    return (
        <View className="px-4 pb-10">
            {groups.map(group => (
                <EventCardSection
                    key={group.cardType}
                    cardType={group.cardType}
                    fights={group.fights}
                    canPredictFight={canPredictFight}
                    onPredict={fightId => guardPredict(() => predictSheet.open({ fightId }))}
                    leaderOf={fight =>
                        getLeaderLabel(
                            fight,
                            stats?.fights.find(item => item.fightId === fight.id),
                        )
                    }
                    faded={event.status === 'cancelled'}
                />
            ))}
            {event.cancelledFights.length > 0 ? (
                <EventCancelledSection fights={event.cancelledFights} />
            ) : null}
            <PredictSheet {...predictSheet.sheetProps} settings={settings} />
        </View>
    );
}
