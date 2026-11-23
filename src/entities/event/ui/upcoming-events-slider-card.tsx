import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { Card, CardContent } from '@/shared/ui/card';
import { ImageWithBlurryBackground } from '@/shared/ui/image-with-blurry-background';
import {
    TypographyH3,
    TypographyH6,
    TypographySmall,
} from '@/shared/ui/typography';
import { withDateTBA } from '@/shared/utils/date-only/with-date-tba';
import { getValidImageSrc } from '@/shared/utils/get-valid-image-src';

import { useEventDateTime } from '../model/hooks/use-event-date-time';
import type { EventSummaryResponse } from '../types/event-summary-response.type';

interface UpcomingEventsSliderCardProps {
    event: EventSummaryResponse;
}

/**
 * Card component for displaying a single event in the upcoming events slider
 */
export function UpcomingEventsSliderCard({
    event,
}: UpcomingEventsSliderCardProps) {
    const [hasError, setHasError] = useState(false);
    const formattedDateTime = useEventDateTime(event);

    return (
        <Link href={`/events/${event.slug}`} asChild>
            <Pressable role="link" className="h-full active:opacity-70">
                <Card className="border-line-1 bg-surface-1 h-full flex-col gap-0 overflow-hidden rounded-2xl border p-0 shadow-none">
                    <ImageWithBlurryBackground
                        src={getValidImageSrc(event.posterURI)}
                        alt={`Event poster for ${event.fullName}`}
                        onError={() => setHasError(true)}
                        hasError={hasError}
                        aspectRatio={352 / 424}
                        containerClassName="h-[212px] w-full shrink-0 rounded-b-none"
                    />

                    <CardContent className="flex-1 px-[10px] py-[10px]">
                        <TypographyH3 className="leading-[1.4] font-bold">
                            {event.name}
                        </TypographyH3>

                        <TypographyH6 className="line-clamp-1 text-sm leading-[1.4]">
                            {event.title ?? 'Event Details TBA'}
                        </TypographyH6>

                        <TypographySmall className="text-tertiary mt-2 leading-none font-medium">
                            {withDateTBA(() => formattedDateTime)}
                        </TypographySmall>
                    </CardContent>
                </Card>
            </Pressable>
        </Link>
    );
}
