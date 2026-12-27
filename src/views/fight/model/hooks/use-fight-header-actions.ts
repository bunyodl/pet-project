import { useRouter } from 'expo-router';
import { Share } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { entityHref } from '@/shared/config/entity-href';
import { routes } from '@/shared/config/routes';
import { reportError } from '@/shared/lib/error-reporter';
import { buildWebUrl } from '@/shared/lib/urls/build-web-url';
import { showToast } from '@/shared/ui/show-toast';

async function shareEvent(eventSlug: string) {
    try {
        await Share.share({ message: buildWebUrl('events', eventSlug) });
    } catch (error) {
        reportError(error);
        showToast({ message: "Couldn't open sharing. Try again.", tone: 'loss' });
    }
}

export function useFightHeaderActions(event: EventDetailsResponse | undefined) {
    const router = useRouter();

    function onBack() {
        if (event) {
            router.dismissTo(entityHref.event(event.slug) ?? routes.eventsHub);
        } else if (router.canGoBack()) {
            router.back();
        } else {
            router.replace(routes.home);
        }
    }

    const onShare = event ? () => void shareEvent(event.slug) : null;

    return { onBack, onShare };
}
