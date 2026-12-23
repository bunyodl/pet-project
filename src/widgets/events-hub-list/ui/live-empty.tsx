import { useRouter } from 'expo-router';
import CalendarClock from 'lucide-react-native/icons/calendar-clock';

import type { EventSummaryResponse } from '@/entities/event';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { formatDateWithTime } from '../lib/format-event-date';

export function LiveEmpty({ next }: { next?: EventSummaryResponse }) {
    const router = useRouter();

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
            {next ? (
                <FeatureGate name="eventReminders">
                    <Button
                        variant="ghost"
                        shape="pill"
                        onPress={() => router.push(routes.event(next.slug))}
                    >
                        Set a Reminder
                    </Button>
                </FeatureGate>
            ) : null}
        </EmptyState>
    );
}
