import { useQueryClient } from '@tanstack/react-query';
import { ExternalLink } from 'lucide-react-native';
import { Pressable, RefreshControl, ScrollView, View } from 'react-native';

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
import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Banner } from '@/shared/ui/banner';
import { Icon } from '@/shared/ui/icon';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';

import { useEventTab } from '../model/hooks/use-event-tab';
import { EventTabs } from './event-tabs';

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
                                guardPredict={action =>
                                    guard({ kind: 'predict' }, action)
                                }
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

function RefundLink({
    ticketingURI,
}: {
    ticketingURI: string | null | undefined;
}) {
    if (getOpenableUrl(ticketingURI) === null) {
        return null;
    }

    return (
        <Pressable
            role="link"
            onPress={() => void openLink(ticketingURI)}
            className="min-h-10 flex-row items-center gap-1.5 active:opacity-70"
        >
            <Text className="text-body-sm text-primary-text font-semibold">
                Refunds go through the ticket seller
            </Text>
            <Icon as={ExternalLink} className="text-primary-text size-3.5" />
        </Pressable>
    );
}
