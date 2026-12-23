import { useRouter } from 'expo-router';
import { Share } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { routes } from '@/shared/config/routes';

import { buildShareUrl } from '../../lib/build-share-url';

export function useFightHeaderActions(event: EventDetailsResponse | undefined) {
    const router = useRouter();

    function onBack() {
        if (event) {
            router.dismissTo(routes.event(event.slug));
        } else if (router.canGoBack()) {
            router.back();
        } else {
            router.replace(routes.home);
        }
    }

    const onShare = event
        ? () => {
              void Share.share({ message: buildShareUrl(event.slug) });
          }
        : null;

    return { onBack, onShare };
}
