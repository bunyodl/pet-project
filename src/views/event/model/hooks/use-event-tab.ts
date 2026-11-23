import { useLocalSearchParams, useRouter } from 'expo-router';

import type { EventTab } from '../../config/event-tabs';
import { isEventTab } from '../../lib/is-event-tab';

export function useEventTab(finished: boolean) {
    const { tab } = useLocalSearchParams<{ tab?: string }>();
    const router = useRouter();
    const current: EventTab = isEventTab(tab)
        ? tab
        : finished
          ? 'results'
          : 'card';

    return {
        tab: current,
        setTab: (next: EventTab) => router.setParams({ tab: next }),
    };
}
