import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { Card, CardContent } from '@/shared/ui/card';
import { ImageWithBlurryBackground } from '@/shared/ui/image-with-blurry-background';
import { TypographyH3, TypographySmall } from '@/shared/ui/typography';
import { withDateTBA } from '@/shared/utils/date-only/with-date-tba';
import { getValidImageSrc } from '@/shared/utils/get-valid-image-src';

import { useEventDateTime } from '../model/hooks/use-event-date-time';
import type { EventSummaryResponse } from '../types/event-summary-response.type';

interface EventsSliderCardProps {
    event: EventSummaryResponse;
    priority?: boolean;
}

/**
 * Card component for displaying a single event in the events slider
 */
export function EventsSliderCard({
    event,
    priority = false,
}: EventsSliderCardProps) {
    const [hasError, setHasError] = useState(false);
    const formattedDateTime = useEventDateTime(event);

    return (
        <Link href={`/events/${event.slug}`} asChild>
            <Pressable role="link" className="active:opacity-70">
                <Card className="bg-background gap-0 overflow-hidden rounded-2xl border-0 py-0 shadow-none">
                    <ImageWithBlurryBackground
                        src={getValidImageSrc(event.bannerURI)}
                        alt={`Event banner for ${event.fullName}`}
                        priority={priority}
                        onError={() => setHasError(true)}
                        hasError={hasError}
                        aspectRatio={1220 / 389}
                        containerClassName="w-full h-[131px] rounded-b-none"
                    />

                    <CardContent className="border-border bg-subtle flex-col border px-4 py-3">
                        <TypographyH3 className="mb-1 line-clamp-2 leading-[1.4]">
                            {event.fullName}
                        </TypographyH3>

                        <TypographySmall className="text-tertiary leading-none">
                            {withDateTBA(() => formattedDateTime)}
                        </TypographySmall>
                    </CardContent>
                </Card>
            </Pressable>
        </Link>
    );
}
