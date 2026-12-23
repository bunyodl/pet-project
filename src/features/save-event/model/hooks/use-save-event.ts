import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { routes } from '@/shared/config/routes';
import { track } from '@/shared/lib/analytics/analytics';
import { showToast } from '@/shared/ui/show-toast';

import { savedEventsKeys } from '../query-keys';
import {
    hasSeenFirstSave,
    markFirstSaveSeen,
    readSavedEvents,
    writeSavedEvents,
} from '../saved-events-storage';
import { useSavedEvents, useSavedEventsScope } from './use-saved-events';

export type SavedEventSummary = Omit<SavedEvent, 'savedAt'>;

export function useSaveEvent(summary: SavedEventSummary) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const scope = useSavedEventsScope();
    const { events } = useSavedEvents();
    const saved = events.some(event => event.slug === summary.slug);

    async function showFirstSaveToast() {
        if (await hasSeenFirstSave()) {
            return;
        }
        await markFirstSaveSeen();
        showToast({
            message: 'Saved to your Profile',
            action: { label: 'View', onPress: () => router.push(routes.saved) },
        });
    }

    async function toggle() {
        const queryKey = savedEventsKeys.scope(scope);
        const current = await queryClient.ensureQueryData({
            queryKey,
            queryFn: () => readSavedEvents(scope),
        });
        const wasSaved = current.some(event => event.slug === summary.slug);
        const next = wasSaved
            ? current.filter(event => event.slug !== summary.slug)
            : [{ ...summary, savedAt: new Date().toISOString() }, ...current];

        queryClient.setQueryData(queryKey, next);
        await writeSavedEvents(scope, next);
        if (!wasSaved) {
            track('event_saved', {});
        }
        if (!wasSaved) {
            await showFirstSaveToast();
        }
    }

    return { saved, toggle };
}
