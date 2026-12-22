import { useLocalSearchParams, useRouter } from 'expo-router';

import type { FighterTabValue } from '../../config/fighter-tabs';
import { isFighterTab } from '../../lib/is-fighter-tab';

export function useFighterTab() {
    const { tab } = useLocalSearchParams<{ tab?: string }>();
    const router = useRouter();
    const current: FighterTabValue = isFighterTab(tab) ? tab : 'overview';

    return {
        tab: current,
        setTab: (next: FighterTabValue) => router.setParams({ tab: next }),
    };
}
