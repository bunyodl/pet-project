import { View } from 'react-native';

import { AttendEventIcon } from '@/shared/assets/svg/attend-event-icon';
import { WatchStreamIcon } from '@/shared/assets/svg/watch-stream-icon';
import { TypographyH1, TypographyH3 } from '@/shared/ui/typography';
import { withDateTBA } from '@/shared/utils/date-only/with-date-tba';

import { getAttendEventLink } from '../../lib/client-links/get-attend-event-link';
import { getWatchStreamLink } from '../../lib/client-links/get-watch-stream-link';
import { useLocalEventDateTime } from '../../model/hooks/use-event-date-time';
import type { EventDetailsResponse } from '../../types/event-details-response.type';
import { StatusBadge } from '../status-badge';
import { EventDetailsCardContent } from './event-details-card-content';
import { EventDetailsCTAButton } from './event-details-cta-button';
import { LocalTimeBadge } from './local-time-badge';

interface EventDetailsCardProps {
    eventDetails: EventDetailsResponse;
}

export function EventDetailsCard({ eventDetails }: EventDetailsCardProps) {
    const { text: dateTimeText, isLocalTime } =
        useLocalEventDateTime(eventDetails);
    const watchStreamLink = getWatchStreamLink(eventDetails.mediaLinks);
    const attendEventLink = getAttendEventLink(
        eventDetails.mediaLinks,
        eventDetails.ticketingURI,
    );
    const title = eventDetails.title
        ? `${eventDetails.name}: ${eventDetails.title}`
        : eventDetails.name;

    return (
        <View className="z-20 mt-14 flex-col gap-5">
            <View className="flex-col gap-2">
                <View className="flex-col items-center gap-2">
                    <TypographyH1 className="text-center font-semibold">
                        {title}
                    </TypographyH1>
                    {eventDetails.status === 'cancelled' && (
                        // The kit badge sizes to its content with `self-start`;
                        // centred here as the web's `w-fit` badge is.
                        <StatusBadge className="shrink-0 self-center">
                            Cancelled
                        </StatusBadge>
                    )}
                </View>

                <View className="flex-row flex-wrap items-center justify-center gap-2">
                    <TypographyH3 className="text-center leading-[1.4] font-medium">
                        {withDateTBA(() => dateTimeText)}
                    </TypographyH3>
                    {isLocalTime && <LocalTimeBadge />}
                </View>
            </View>

            <View className="w-full flex-row flex-wrap items-center justify-between gap-2">
                {eventDetails.status !== 'cancelled' && (
                    <EventDetailsCTAButton
                        icon={WatchStreamIcon}
                        text="Watch stream"
                        href={watchStreamLink}
                    />
                )}

                {eventDetails.status === 'scheduled' && (
                    <EventDetailsCTAButton
                        icon={AttendEventIcon}
                        text="Attend event"
                        href={attendEventLink}
                    />
                )}
            </View>

            <EventDetailsCardContent eventDetails={eventDetails} />
        </View>
    );
}
