import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { EventTopActions, RemindMeSlot } from '@/widgets/event-actions';
import { EventFightCard } from '@/widgets/event-fight-card';
import { EventHero } from '@/widgets/event-hero';

import { type EventDetailsResponse, eventQueryKeys } from '@/entities/event';
import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useEventTab } from '../model/hooks/use-event-tab';
import { EventTabs } from './event-tabs';

export function EventScreen({ event }: { event: EventDetailsResponse }) {
    const queryClient = useQueryClient();
    const { guard, sheetProps } = useAuthGate();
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
                <EventHero
                    event={event}
                    actions={<EventTopActions event={event} guard={guard} />}
                    remindSlot={<RemindMeSlot event={event} guard={guard} />}
                />
                <EventTabs
                    tab={tab}
                    onTabChange={setTab}
                    panels={{
                        card: <EventFightCard event={event} />,
                        details: null,
                        results: null,
                    }}
                />
            </ScrollView>
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
