import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';

import { routes } from '@/shared/config/routes';

import type { UnlockKind } from '../types/unlock-moment.type';

export interface OpenUnlockOptions {
    eventSlug: string | null;
    vibration: boolean;
}

export function openUnlock(
    kind: UnlockKind,
    { eventSlug, vibration }: OpenUnlockOptions,
): void {
    if (vibration) {
        void Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success,
        );
    }
    router.push({
        pathname: routes.unlock,
        params: eventSlug === null ? { kind } : { kind, event: eventSlug },
    });
}
