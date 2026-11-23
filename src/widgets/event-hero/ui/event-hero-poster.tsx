import { ChevronLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { EventPoster } from '@/shared/ui/event-poster';
import { IconButton } from '@/shared/ui/icon-button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';

import { SQUARE_CORNERS } from '../config/square-corners';
import { useBackOrHome } from '../model/hooks/use-back-or-home';

const POSTER_PADDING = 16;

type EventHeroPosterProps = {
    event: EventDetailsResponse;
    actions?: ReactNode;
};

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
                <IconButton
                    variant="dark"
                    icon={ChevronLeft}
                    label="Back"
                    onPress={goBack}
                />
                <View className="flex-row gap-2">{actions}</View>
            </View>
        </EventPoster>
    );
}
