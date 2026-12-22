import { Swords } from 'lucide-react-native';
import { View } from 'react-native';

import { PredictSheet, usePredictSheet } from '@/features/predict-pick';
import { usePredictionSettings } from '@/features/prediction-settings';

import { type EventDetailsResponse, groupFightCards } from '@/entities/event';
import { useGetEventPredictionStats } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { EmptyState } from '@/shared/ui/empty-state';

import { getLeaderLabel } from '../lib/get-leader-label';
import { EventCancelledSection } from './event-cancelled-section';
import { EventCardSection } from './event-card-section';

type EventFightCardProps = {
    event: EventDetailsResponse;
    guardPredict: (action: () => void) => void;
};

export function EventFightCard({ event, guardPredict }: EventFightCardProps) {
    const upcoming =
        event.status !== 'finished' && event.status !== 'cancelled';
    const canPredict =
        isFeatureEnabled('predictions') && event.predictionsEnabled && upcoming;
    const { data: stats } = useGetEventPredictionStats({
        eventSlug: event.slug,
        enabled: canPredict,
    });
    const predictSheet = usePredictSheet();
    const { settings } = usePredictionSettings();
    const groups = groupFightCards({ fightCards: event.fightCards });

    if (groups.length === 0 && event.cancelledFights.length === 0) {
        return (
            <EmptyState
                icon={Swords}
                title="No Bouts Yet"
                message={
                    event.status === 'cancelled'
                        ? 'This event was cancelled before any bouts were listed.'
                        : 'The fight card appears here once the bouts are announced.'
                }
                className="pt-14"
            />
        );
    }

    return (
        <View className="px-4 pb-10">
            {groups.map(group => (
                <EventCardSection
                    key={group.cardType}
                    cardType={group.cardType}
                    fights={group.fights}
                    canPredict={canPredict}
                    onPredict={fightId =>
                        guardPredict(() => predictSheet.open({ fightId }))
                    }
                    leaderOf={fight =>
                        getLeaderLabel(
                            fight,
                            stats?.fights.find(
                                item => item.fightId === fight.id,
                            ),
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
