import ExternalLink from 'lucide-react-native/icons/external-link';
import Ticket from 'lucide-react-native/icons/ticket';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { type EventDetailsResponse, getEventStartTime } from '@/entities/event';

import { useNow } from '@/shared/hooks/use-now';
import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Button } from '@/shared/ui/button';
import { Countdown } from '@/shared/ui/countdown';
import { Icon } from '@/shared/ui/icon';

import { COUNTDOWN_STEP_MS } from '../config/event-hero-config';

interface EventUpcomingBlockProps {
    event: EventDetailsResponse;
    remindSlot?: ReactNode;
}

export function EventUpcomingBlock({ event, remindSlot }: EventUpcomingBlockProps) {
    const now = useNow(COUNTDOWN_STEP_MS);
    const startsAt = getEventStartTime(event);
    const hasTickets = getOpenableUrl(event.ticketingURI) !== null;

    return (
        <View className="gap-2.5 px-4 pt-4.5">
            {startsAt === null ? null : <Countdown variant="row" startsAt={startsAt} now={now} />}
            {hasTickets ? (
                <Button size="cta" onPress={() => void openLink(event.ticketingURI)}>
                    <Icon as={Ticket} />
                    Get Tickets
                    <Icon as={ExternalLink} className="size-4 opacity-80" />
                </Button>
            ) : null}
            {remindSlot}
        </View>
    );
}
