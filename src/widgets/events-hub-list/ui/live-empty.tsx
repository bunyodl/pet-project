import { useRouter } from 'expo-router';
import CalendarClock from 'lucide-react-native/icons/calendar-clock';

import type { EventSummaryResponse } from '@/entities/event';

import { entityHref } from '@/shared/config/entity-href';
import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { formatDateWithTime } from '../lib/format-event-date';

export function LiveEmpty({ next }: { next?: EventSummaryResponse }) {
    const router = useRouter();
    const href = next ? entityHref.event(next.slug) : null;

    return (
        <EmptyState
            className="pt-14"
            icon={CalendarClock}
            title="Nothing Live Right Now"
            message={
                next
                    ? `Next up: ${next.name} · ${formatDateWithTime(next)}`
                    : 'Live events show up here as they start.'
            }
        >
            {href ? (
                <FeatureGate name="eventReminders">
                    <Button variant="ghost" shape="pill" onPress={() => router.push(href)}>
                        Set a Reminder
                    </Button>
                </FeatureGate>
            ) : null}
        </EmptyState>
    );
}
