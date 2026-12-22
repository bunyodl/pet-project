import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { EventDetailsTab } from '@/widgets/event-details-tab';
import { EventFightCard } from '@/widgets/event-fight-card';
import { EventHero } from '@/widgets/event-hero';
import { EventResultsTab } from '@/widgets/event-results-tab';

import { useRecordRecentView } from '@/features/recently-viewed';

import { type EventDetailsResponse, eventQueryKeys } from '@/entities/event';
import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useEventTab } from '../model/hooks/use-event-tab';
import { EventCancelledBanner } from './event-cancelled-banner';
import { EventTabs } from './event-tabs';

export function EventScreen({ event }: { event: EventDetailsResponse }) {
    const queryClient = useQueryClient();
    const gate = useAuthGate();
    useRecordRecentView({
        kind: 'event',
        slug: event.slug,
        name: event.name,
    });
    const { tab, setTab } = useEventTab(event.status === 'finished');
    const { refreshing, onRefresh } = usePullToRefresh(
        () =>
            queryClient.refetchQueries({
                queryKey: eventQueryKeys.detailsBySlug(event.slug),
            }),
        () =>
            queryClient.refetchQueries({
                queryKey: predictionQueryKeys.eventStats(event.slug),
            }),
    );

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                <EventHero event={event} />
                {event.status === 'cancelled' ? (
                    <EventCancelledBanner event={event} />
                ) : null}
                <EventTabs
                    tab={tab}
                    onTabChange={setTab}
                    panels={{
                        card: (
                            <EventFightCard
                                event={event}
                                guardPredict={action =>
                                    gate.guard({ kind: 'predict' }, action)
                                }
                            />
                        ),
                        details: <EventDetailsTab event={event} />,
                        results: <EventResultsTab event={event} />,
                    }}
                />
            </ScrollView>
            <AuthGateSheet {...gate.sheetProps} />
        </ScreenEnter>
    );
}
