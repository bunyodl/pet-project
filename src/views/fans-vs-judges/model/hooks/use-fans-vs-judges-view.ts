import { useLocalSearchParams, useRouter } from 'expo-router';

import type { FansVsJudgesView } from '@/shared/config/routes';

import { isFansVsJudgesView } from '../../lib/is-fans-vs-judges-view';

export function useFansVsJudgesView() {
    const { view } = useLocalSearchParams<{ view?: string }>();
    const router = useRouter();

    return {
        view: isFansVsJudgesView(view) ? view : 'overview',
        setView: (next: FansVsJudgesView) => router.setParams({ view: next }),
    } as const;
}
