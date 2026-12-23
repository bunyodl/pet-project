import { RefreshControl, ScrollView } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { EventTopActions, RemindMeSlot } from '@/widgets/event-actions';
import { EventDetailsTab } from '@/widgets/event-details-tab';
import { EventFightCard } from '@/widgets/event-fight-card';
import { EventHero } from '@/widgets/event-hero';
import { EventResultsTab } from '@/widgets/event-results-tab';

import { useRecordRecentView } from '@/features/recently-viewed';

import type { EventDetailsResponse } from '@/entities/event';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useEventRefresh } from '../model/hooks/use-event-refresh';
import { useEventTab } from '../model/hooks/use-event-tab';
import { CancelledBanner } from './cancelled-banner';
import { EventTabs } from './event-tabs';

export function EventScreen({ event }: { event: EventDetailsResponse }) {
    useRecordRecentView({ kind: 'event', slug: event.slug, name: event.name });
    const { guard, sheetProps } = useAuthGate();
    const { tab, setTab } = useEventTab(event.status === 'finished');
    const { refreshing, onRefresh } = useEventRefresh(event.slug);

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
                {event.status === 'cancelled' ? <CancelledBanner event={event} /> : null}
                <EventTabs
                    tab={tab}
                    onTabChange={setTab}
                    panels={{
                        card: (
                            <EventFightCard event={event} guardPredict={openSheet => openSheet()} />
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
