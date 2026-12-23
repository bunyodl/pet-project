import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { EventPoster } from '@/shared/ui/event-poster';
import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';
import { useSafeTopHeight } from '@/shared/ui/safe-top';

import { POSTER_PADDING } from '../config/event-hero-config';
import { SQUARE_CORNERS } from '../config/square-corners';
import { useBackOrHome } from '../model/hooks/use-back-or-home';

interface EventHeroPosterProps {
    event: EventDetailsResponse;
    actions?: ReactNode;
}

export function EventHeroPoster({ event, actions }: EventHeroPosterProps) {
    const goBack = useBackOrHome();
    const topOffset = useSafeTopHeight() - POSTER_PADDING;

    return (
        <EventPoster
            size="hero"
            title={event.name}
            imageUri={event.posterURI ?? event.bannerURI}
            className={SQUARE_CORNERS}
        >
            <View
                className="w-full flex-row items-center justify-between"
                style={{ marginTop: topOffset }}
            >
                <PinnedBack
                    scrolled={<IconButton icon={ChevronLeft} label="Back" onPress={goBack} />}
                >
                    <IconButton variant="dark" icon={ChevronLeft} label="Back" onPress={goBack} />
                </PinnedBack>
                <View className="flex-row gap-2">{actions}</View>
            </View>
        </EventPoster>
    );
}
