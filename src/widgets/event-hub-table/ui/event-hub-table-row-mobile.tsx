import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import {
    EventDateBadge,
    type EventSummaryResponse,
    getWatchStreamProviderName,
} from '@/entities/event';

import { cn } from '@/shared/lib/class-names/cn';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import {
    TypographyH4,
    TypographyH6,
    TypographySmall,
} from '@/shared/ui/typography';

import type { EventsHubMode } from '../model/use-events-hub-filters';

interface EventHubTableRowMobileProps {
    event: EventSummaryResponse;
    index: number;
    mode: EventsHubMode;
}

// Web builds this row from table column defs
// (`use-generate-events-hub-table-columns-mobile.tsx`); the three cells live
// here. Web `truncate` does nothing on native, so lines use `line-clamp-1`.
export function EventHubTableRowMobile({
    event,
    index,
    mode,
}: EventHubTableRowMobileProps) {
    const logo = getValidImageSrc(event.organizationLogoURI);
    const watchProviderName =
        mode === 'completed'
            ? getWatchStreamProviderName(event.mediaLinks)
            : null;

    return (
        <Link href={`/events/${event.slug}`} asChild>
            <Pressable
                role="link"
                aria-label={event.fullName}
                className={cn(
                    'active:bg-muted/50 mb-4 h-[92px] w-full flex-row items-center rounded-2xl',
                    index % 2 === 0 && 'bg-surface-1',
                )}
            >
                <View className="w-20 p-2">
                    <Avatar className="border-line-3 bg-background ml-2 size-15 border">
                        {logo ? (
                            <AvatarImage
                                src={logo}
                                alt={event.organizationName}
                                contentFit="contain"
                                className="p-1"
                            />
                        ) : null}
                        <AvatarFallback className="bg-background">
                            <TypographyH4 className="font-bold">
                                {initialsFormatter(event.organizationName)}
                            </TypographyH4>
                        </AvatarFallback>
                    </Avatar>
                </View>

                <View className="flex-1 items-start justify-start p-2 pl-2.5">
                    <TypographyH4 className="line-clamp-1 text-base leading-[1.4]">
                        {event.name}
                    </TypographyH4>
                    {event.title ? (
                        <TypographyH6 className="line-clamp-1 text-sm leading-[1.4]">
                            {event.title}
                        </TypographyH6>
                    ) : null}
                    {event.location ? (
                        <TypographySmall className="text-tertiary line-clamp-1 w-full font-medium">
                            {event.location}
                        </TypographySmall>
                    ) : null}
                    {watchProviderName ? (
                        <TypographySmall className="text-foreground line-clamp-1 w-full font-semibold">
                            {`Watch: ${watchProviderName}`}
                        </TypographySmall>
                    ) : null}
                </View>

                <View className="min-w-[100px] p-2">
                    <EventDateBadge
                        dateStr={event.date}
                        time={event.time}
                        startsAt={event.startsAt}
                        className="mr-2 ml-auto"
                    />
                </View>
            </Pressable>
        </Link>
    );
}
