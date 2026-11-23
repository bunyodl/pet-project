import { Clock, MapPin } from 'lucide-react-native';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { Typography } from '@/shared/ui/typography-comp';

import { formatEventCalendarLine } from '../lib/format-event-calendar-line';
import { getEventPlace } from '../lib/get-event-place';
import { EventMetaLine } from './event-meta-line';

export function EventTitleBlock({ event }: { event: EventDetailsResponse }) {
    const calendar = formatEventCalendarLine(event);
    const place = getEventPlace(event);

    return (
        <>
            <Typography
                variant="page-title"
                role="heading"
                aria-level={1}
                className="text-ink"
            >
                {event.fullName}
            </Typography>
            <View className="gap-2.5">
                {calendar ? (
                    <EventMetaLine icon={Clock} text={calendar} />
                ) : null}
                {place ? <EventMetaLine icon={MapPin} text={place} /> : null}
            </View>
        </>
    );
}
