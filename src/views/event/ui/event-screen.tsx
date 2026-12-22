import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView, View } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { EventTopActions, RemindMeSlot } from '@/widgets/event-actions';
import { EventDetailsTab } from '@/widgets/event-details-tab';
import { EventFightCard } from '@/widgets/event-fight-card';
import { EventHero } from '@/widgets/event-hero';
import { EventResultsTab } from '@/widgets/event-results-tab';

import { useRecordRecentView } from '@/features/recently-viewed';

import { type EventDetailsResponse, eventQueryKeys } from '@/entities/event';
import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { Banner } from '@/shared/ui/banner';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useEventTab } from '../model/hooks/use-event-tab';
import { EventTabs } from './event-tabs';
import { RefundLink } from './refund-link';

export function EventScreen({ event }: { event: EventDetailsResponse }) {
    const queryClient = useQueryClient();
    useRecordRecentView({
        kind: 'event',
        slug: event.slug,
        name: event.name,
    });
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
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <EventHero
                    event={event}
                    actions={<EventTopActions event={event} guard={guard} />}
                    remindSlot={<RemindMeSlot event={event} guard={guard} />}
                />
                {event.status === 'cancelled' ? (
                    <View className="px-4 pt-4.5">
                        <Banner
                            variant="error"
                            title="This Event Was Cancelled"
                            message={`${event.organization.name} announced the cancellation. Predictions are closed and reminders were turned off.`}
                            action={
                                <RefundLink ticketingURI={event.ticketingURI} />
                            }
                        />
                    </View>
                ) : null}
                <EventTabs
                    tab={tab}
                    onTabChange={setTab}
                    panels={{
                        card: (
                            <EventFightCard
                                event={event}
                                guardPredict={openSheet => openSheet()}
                            />
                        ),
                        details: <EventDetailsTab event={event} />,
                        results: <EventResultsTab event={event} />,
                    }}
                />
            </ScrollView>
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
